<?php

namespace App\Support;

use App\Models\GoogleReview;
use App\Models\Setting;
use App\Models\Video;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;
use RuntimeException;

/**
 * Server-side refresh of the YouTube videos (daily) and the Google rating and reviews (weekly).
 * Runs from the scheduler (routes/console.php, cPanel cron) and from the dashboard's "Sync now" buttons.
 * Keys come from .env (YOUTUBE_API_KEY, GOOGLE_PLACES_API_KEY) or, if empty there, from the ones typed in the dashboard.
 */
class Sync
{
    private const YT = 'https://www.googleapis.com/youtube/v3';

    private const PLACES = 'https://places.googleapis.com/v1';

    public static function youtubeKey(): string
    {
        return (string) (config('services.youtube.key') ?: (Setting::get('secrets')['youtube'] ?? ''));
    }

    public static function placesKey(): string
    {
        return (string) (config('services.google_places.key') ?: (Setting::get('secrets')['google'] ?? '') ?: self::youtubeKey());
    }

    // ---------- YouTube ----------

    /**
     * Adds new uploads from a channel and refreshes view counts. Returns how many videos were added.
     * main: the doctor's explanations; new ones are hidden for review unless "show new videos" is on.
     * surgical: the operations channel, shown on its own page (the page itself stays off until the doctor decides).
     */
    public static function youtube(string $channel = 'main'): int
    {
        $settingKey = $channel === 'surgical' ? 'surgical' : 'youtube';
        $setting = Setting::get($settingKey);
        try {
            $key = self::youtubeKey() ?: throw new RuntimeException('No API key');
            $found = self::fetchUploads((string) ($setting['channel'] ?? ''), $key);
        } catch (\Throwable $e) {
            Setting::patch($settingKey, ['lastError' => $e->getMessage()]);
            throw $e;
        }
        $show = $channel === 'surgical' ? true : (bool) (Setting::get('youtube')['autoShow'] ?? false);

        return DB::transaction(function () use ($channel, $found, $show, $settingKey) {
            $have = Video::where('channel', $channel)->get()->keyBy('youtube_id');
            foreach ($have as $ytId => $v) {
                if (isset($found[$ytId])) {
                    $f = $found[$ytId];
                    $v->views = $f['views'] ?: $v->views;
                    $v->view_count = $f['viewCount'] ?? $v->view_count;
                    $v->published = $v->published ?: $f['published'];
                    $v->save();
                }
            }
            $new = array_diff_key($found, $have->all());
            if ($new) {
                // newest uploads go on top of the list
                Video::where('channel', $channel)->increment('position', count($new));
                $i = 0;
                foreach ($new as $ytId => $f) {
                    Video::create([
                        'id' => Str::lower(Str::random(8)), 'channel' => $channel, 'url' => "https://www.youtube.com/watch?v={$ytId}",
                        'title' => ['ar' => $f['title'], 'en' => $f['title']], 'views' => $f['views'], 'view_count' => $f['viewCount'],
                        'published' => $f['published'], 'featured' => false, 'enabled' => $show, 'added_at' => now()->toIso8601ZuluString(),
                        'position' => $i++,
                    ]);
                }
            }
            Setting::patch($settingKey, ['lastSync' => now()->toIso8601ZuluString(), 'lastError' => null]);

            return count($new);
        });
    }

    private static function fetchUploads(string $channel, string $key): array
    {
        $get = function (string $path, array $q) use ($key) {
            // The key is limited to the site's address in Google Cloud, so say which site is asking
            $r = Http::timeout(20)->withHeaders(['Referer' => rtrim(config('app.url'), '/').'/'])->get(self::YT.'/'.$path, $q + ['key' => $key]);
            if (! $r->ok()) {
                throw new RuntimeException($r->json('error.message') ?? 'YouTube API error '.$r->status());
            }

            return $r->json();
        };
        $v = trim($channel);
        $q = preg_match('/(UC[\w-]{22})/', $v, $m) ? ['id' => $m[1]]
            : ['forHandle' => '@'.ltrim(preg_match('/@([\w.-]+)/', $v, $h) ? $h[1] : preg_replace(['#^https?://(www\.)?youtube\.com/#', '#/.*$#'], '', $v), '@')];
        $uploads = $get('channels', ['part' => 'contentDetails'] + $q)['items'][0]['contentDetails']['relatedPlaylists']['uploads']
            ?? throw new RuntimeException('Channel not found');

        $found = [];
        $page = null;
        do {
            $pl = $get('playlistItems', array_filter(['part' => 'snippet,contentDetails', 'maxResults' => 50, 'playlistId' => $uploads, 'pageToken' => $page]));
            foreach ($pl['items'] ?? [] as $it) {
                $id = $it['snippet']['resourceId']['videoId'] ?? null;
                $title = $it['snippet']['title'] ?? '';
                if (! $id || isset($found[$id]) || in_array($title, ['Private video', 'Deleted video'], true)) {
                    continue;
                }
                $found[$id] = ['title' => $title, 'published' => $it['contentDetails']['videoPublishedAt'] ?? null, 'views' => '', 'viewCount' => null];
            }
            $page = $pl['nextPageToken'] ?? null;
        } while ($page);

        foreach (array_chunk(array_keys($found), 50) as $ids) {
            foreach ($get('videos', ['part' => 'statistics', 'id' => implode(',', $ids)])['items'] ?? [] as $it) {
                if (isset($it['statistics']['viewCount'])) {
                    $n = (int) $it['statistics']['viewCount'];
                    $found[$it['id']]['viewCount'] = $n;
                    $found[$it['id']]['views'] = self::compact($n);
                }
            }
        }

        return $found;
    }

    public static function compact(int $n): string
    {
        $fmt = fn ($x, $big) => rtrim(rtrim(number_format($x, $big ? 0 : 1, '.', ''), '0'), '.');

        return $n >= 1e6 ? $fmt($n / 1e6, $n >= 1e7).'M' : ($n >= 1e3 ? $fmt($n / 1e3, $n >= 1e4).'K' : (string) $n);
    }

    public static function youtubeId(string $url): string
    {
        $url = trim($url);
        if (preg_match('/^[\w-]{11}$/', $url)) {
            return $url;
        }

        return preg_match('#(?:v=|youtu\.be/|shorts/|embed/|live/)([\w-]{11})#', $url, $m) ? $m[1] : '';
    }

    // ---------- Google ----------

    private static function places(string $method, string $url, string $fields, string $key, array $body = []): array
    {
        $req = Http::timeout(20)->withHeaders(['X-Goog-Api-Key' => $key, 'X-Goog-FieldMask' => $fields]);
        $r = $method === 'POST' ? $req->post($url, $body) : $req->get($url);
        if (! $r->ok()) {
            throw new RuntimeException($r->json('error.message') ?? 'Google error '.$r->status());
        }

        return $r->json() ?? [];
    }

    /** Lets the dashboard find the clinic's Google listing by name. */
    public static function findPlaces(string $query): array
    {
        $key = self::placesKey() ?: throw new RuntimeException('No API key');
        $j = self::places('POST', self::PLACES.'/places:searchText', 'places.id,places.displayName,places.formattedAddress,places.rating,places.userRatingCount', $key,
            ['textQuery' => $query, 'languageCode' => 'ar', 'regionCode' => 'EG']);

        return array_map(fn ($p) => [
            'id' => $p['id'], 'name' => $p['displayName']['text'] ?? '', 'address' => $p['formattedAddress'] ?? '',
            'rating' => $p['rating'] ?? null, 'count' => $p['userRatingCount'] ?? null,
        ], $j['places'] ?? []);
    }

    /** Pulls the live rating, count and latest reviews. Reviews hidden in the dashboard stay hidden. Keeps the newest 12. */
    public static function google(): void
    {
        $g = Setting::get('google');
        try {
            $placeId = $g['placeId'] ?? '' ?: throw new RuntimeException('Choose the clinic listing first');
            $key = self::placesKey() ?: throw new RuntimeException('No API key');
            $j = self::places('GET', self::PLACES.'/places/'.rawurlencode($placeId).'?languageCode=ar', 'displayName,rating,userRatingCount,googleMapsUri,reviews', $key);
        } catch (\Throwable $e) {
            Setting::patch('google', ['lastError' => $e->getMessage()]);
            throw $e;
        }
        DB::transaction(function () use ($j, $g) {
            foreach ($j['reviews'] ?? [] as $r) {
                $t = $r['originalText'] ?? $r['text'] ?? [];
                $row = GoogleReview::firstOrNew(['id' => $r['name']]);
                $row->fill([
                    'author' => $r['authorAttribution']['displayName'] ?? '', 'photo' => $r['authorAttribution']['photoUri'] ?? '',
                    'rating' => $r['rating'] ?? 0, 'text' => trim($t['text'] ?? ''), 'lang' => $t['languageCode'] ?? '',
                    'time' => $r['publishTime'] ?? '', 'when_text' => $r['relativePublishTimeDescription'] ?? '',
                ]);
                $row->save();
            }
            $keep = GoogleReview::orderByDesc('time')->limit(12)->pluck('id');
            GoogleReview::whereKeyNot($keep)->delete();
            Setting::patch('google', [
                'rating' => $j['rating'] ?? null, 'count' => $j['userRatingCount'] ?? null, 'mapsUrl' => $j['googleMapsUri'] ?? '',
                'placeName' => $j['displayName']['text'] ?? ($g['placeName'] ?? ''),
                'lastSync' => now()->toIso8601ZuluString(), 'lastError' => null,
            ]);
        });
    }
}
