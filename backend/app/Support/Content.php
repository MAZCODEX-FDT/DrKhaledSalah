<?php

namespace App\Support;

use App\Models\Article;
use App\Models\Branch;
use App\Models\Faq;
use App\Models\FaqCategory;
use App\Models\GoogleReview;
use App\Models\AftercareSection;
use App\Models\GuideSection;
use App\Models\Media;
use App\Models\Procedure;
use App\Models\ProcedureFaq;
use App\Models\Setting;
use App\Models\Social;
use App\Models\Stat;
use App\Models\Video;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

/**
 * The website content, kept in one MySQL table per kind (procedures, FAQs, branches, videos, articles, images…).
 *
 * - toArray() builds the whole content in the shape the React app uses, so the site loads it in one request.
 * - upsert(), delete() and reorder() are what the dashboard calls for each edit.
 * - replace() writes a whole content document (first publish, seeding, "reset", bulk changes).
 */
class Content
{
    /** API name => [model, key in the content document, extra column values] */
    public const LISTS = [
        'media' => [Media::class, 'media', []],
        'procedures' => [Procedure::class, 'surgeries', []],
        'faq-categories' => [FaqCategory::class, 'faqCategories', []],
        'faqs' => [Faq::class, 'faqs', []],
        'branches' => [Branch::class, 'branches', []],
        'stats' => [Stat::class, 'stats', []],
        'socials' => [Social::class, 'socials', []],
        'videos' => [Video::class, 'videos', ['channel' => 'main']],
        'surgical-videos' => [Video::class, 'surgical.videos', ['channel' => 'surgical']],
        'guide' => [GuideSection::class, 'guide', []],
        'aftercare' => [AftercareSection::class, 'aftercare', []],
        'articles' => [Article::class, 'articles', []],
    ];

    /** Single-record parts of the content. */
    public const SETTINGS = ['doctor', 'contact', 'youtube', 'surgical', 'google', 'tracking'];

    /** Bookkeeping fields the React app keeps at the top level of the content. */
    private const META = ['stockApplied', 'stockVersion', 'contentRev'];

    public static function exists(): bool
    {
        return Setting::whereKey('doctor')->exists();
    }

    /** The whole content. Visitors ($admin = false) never get the API keys. Null before the first publish. */
    public static function toArray(bool $admin = false): ?array
    {
        if (! self::exists()) {
            return null;
        }
        $secrets = $admin ? Setting::get('secrets') : [];
        $list = fn (string $type) => self::query($type)->get()->map->toApi()->values()->all();
        $meta = Setting::get('meta');

        $doc = [
            'version' => 1,
            'doctor' => Setting::get('doctor'),
            'surgeries' => Procedure::with('faqs')->orderBy('position')->get()->map->toApi()->all(),
            'faqs' => $list('faqs'),
            'faqCategories' => $list('faq-categories'),
            'contact' => Setting::get('contact'),
            'socials' => $list('socials'),
            'videos' => $list('videos'),
            'youtube' => [...Setting::get('youtube', ['channel' => '', 'autoShow' => false, 'lastSync' => null, 'lastError' => null]), 'apiKey' => $secrets['youtube'] ?? ''],
            'surgical' => [...Setting::get('surgical', ['channel' => '', 'show' => false, 'lastSync' => null, 'lastError' => null]), 'videos' => $list('surgical-videos')],
            'google' => [
                ...Setting::get('google', ['placeId' => '', 'placeName' => '', 'rating' => null, 'count' => null, 'mapsUrl' => '', 'lastSync' => null, 'lastError' => null]),
                'apiKey' => $secrets['google'] ?? '',
                'reviews' => GoogleReview::orderByDesc('time')->get()->filter(fn ($r) => $admin || ! $r->hidden)->map->toApi()->values()->all(),
            ],
            'guide' => $list('guide'),
            'aftercare' => $list('aftercare'),
            'tracking' => Setting::get('tracking', ['ga4' => '', 'pixel' => '', 'askConsent' => true]),
            'articles' => $list('articles'),
            'branches' => $list('branches'),
            'stats' => $list('stats'),
            'media' => $list('media'),
        ];
        foreach (self::META as $k) {
            if (array_key_exists($k, $meta)) {
                $doc[$k] = $meta[$k];
            }
        }

        return $doc;
    }

    public static function query(string $type)
    {
        [$model, , $scope] = self::def($type);

        return $model::query()->where($scope)->orderBy('position');
    }

    public static function def(string $type): array
    {
        return self::LISTS[$type] ?? abort(404, 'Unknown content type');
    }

    // ---------- One item at a time (dashboard edits) ----------

    /** Creates or updates one item. New items go to the end of the list unless a position is given. */
    public static function upsert(string $type, array $item, ?int $position = null): Model
    {
        [$model, , $scope] = self::def($type);
        $id = (string) ($item['id'] ?? '') ?: Str::lower(Str::random(8));

        return DB::transaction(function () use ($type, $model, $scope, $id, $item, $position) {
            $row = $model::find($id) ?? new $model(['id' => $id]);
            $attrs = $model::attributesFromApi($item);
            if ($type === 'media' && isset($attrs['src']) && str_starts_with($attrs['src'], 'data:image/')) {
                [$attrs['src'], $attrs['path']] = self::storeDataUrl($attrs['src']);
            }
            if ($type === 'faqs' && ! empty($attrs['category_id']) && ! FaqCategory::whereKey($attrs['category_id'])->exists()) {
                $attrs['category_id'] = null;
            }
            $row->fill([...$attrs, ...$scope]);
            if ($position !== null) {
                $row->position = $position;
            } elseif (! $row->exists) {
                $row->position = (int) $model::query()->where($scope)->max('position') + 1;
            }
            $row->save();

            if ($type === 'procedures' && array_key_exists('faqs', $item)) {
                self::syncProcedureFaqs($row, $item['faqs'] ?? []);
            }
            if ($type === 'branches' && ! empty($item['primary'])) {
                Branch::whereKeyNot($row->id)->update(['primary' => false]);
            }
            if ($type === 'videos' && ! empty($item['featured'])) {
                Video::where('channel', 'main')->whereKeyNot($row->id)->update(['featured' => false]);
            }

            return $row->refresh();
        });
    }

    public static function delete(string $type, string $id): void
    {
        [$model, , $scope] = self::def($type);
        DB::transaction(function () use ($type, $model, $scope, $id) {
            $row = $model::query()->where($scope)->find($id);
            if (! $row) {
                return;
            }
            if ($type === 'media') {
                self::forgetImage($row);
            }
            $row->delete();
        });
    }

    /** Saves the order the dashboard shows (ids first to last). */
    public static function reorder(string $type, array $ids): void
    {
        [$model, , $scope] = self::def($type);
        DB::transaction(function () use ($model, $scope, $ids) {
            foreach (array_values($ids) as $i => $id) {
                $model::query()->where($scope)->whereKey($id)->update(['position' => $i]);
            }
        });
    }

    /** Partial update of doctor, contact, youtube, surgical, google or tracking. API keys go to the encrypted secrets. */
    public static function patchSetting(string $key, array $patch): void
    {
        abort_unless(in_array($key, [...self::SETTINGS, 'meta'], true), 404, 'Unknown setting');
        DB::transaction(function () use ($key, $patch) {
            if (in_array($key, ['youtube', 'google'], true) && array_key_exists('apiKey', $patch)) {
                Setting::patch('secrets', [$key => trim((string) $patch['apiKey'])]);
            }
            if ($key === 'google' && isset($patch['reviews']) && is_array($patch['reviews'])) {
                foreach ($patch['reviews'] as $r) {
                    if (isset($r['id'])) {
                        GoogleReview::whereKey($r['id'])->update(['hidden' => ! empty($r['hidden'])]);
                    }
                }
            }
            unset($patch['apiKey'], $patch['reviews'], $patch['videos']);
            if ($key === 'meta') {
                $patch = array_intersect_key($patch, array_flip(self::META));
            }
            if ($patch) {
                Setting::patch($key, $patch);
            }
        });
    }

    // ---------- Whole content ----------

    /** Writes a whole content document: rows not in it are deleted. Used for the first publish, seeding and bulk changes. */
    public static function replace(array $doc): void
    {
        DB::transaction(function () use ($doc) {
            foreach (self::LISTS as $type => [$model, $path, $scope]) {
                $items = data_get($doc, $path);
                if (! is_array($items)) {
                    continue;
                }
                $keep = [];
                foreach (array_values($items) as $i => $item) {
                    if (! is_array($item)) {
                        continue;
                    }
                    $item['id'] = (string) ($item['id'] ?? ($item['slug'] ?? '')) ?: Str::lower(Str::random(8));
                    if (isset($keep[$item['id']])) {
                        continue; // duplicate id in the document: keep the first
                    }
                    $keep[$item['id']] = true;
                    self::upsert($type, $item, $i);
                }
                $gone = $model::query()->where($scope)->whereKeyNot(array_keys($keep))->get();
                foreach ($gone as $row) {
                    self::delete($type, $row->id);
                }
            }

            foreach (self::SETTINGS as $key) {
                if (isset($doc[$key]) && is_array($doc[$key])) {
                    $value = $doc[$key];
                    if (in_array($key, ['youtube', 'google'], true) && array_key_exists('apiKey', $value)) {
                        Setting::patch('secrets', [$key => trim((string) $value['apiKey'])]);
                    }
                    if ($key === 'google') {
                        self::replaceReviews($value['reviews'] ?? []);
                    }
                    unset($value['apiKey'], $value['reviews'], $value['videos']);
                    Setting::put($key, $value);
                }
            }
            Setting::put('meta', array_intersect_key($doc, array_flip(self::META)));
        });
    }

    private static function replaceReviews(array $reviews): void
    {
        $ids = [];
        foreach ($reviews as $r) {
            if (empty($r['id'])) {
                continue;
            }
            $ids[] = $r['id'];
            GoogleReview::updateOrCreate(['id' => $r['id']], GoogleReview::attributesFromApi($r));
        }
        GoogleReview::whereKeyNot($ids)->delete();
    }

    private static function syncProcedureFaqs(Procedure $p, array $faqs): void
    {
        $keep = [];
        foreach (array_values($faqs) as $i => $f) {
            $id = (string) ($f['id'] ?? '') ?: Str::lower(Str::random(8));
            // an id already used by another procedure (copied FAQ) gets a fresh one
            if (ProcedureFaq::whereKey($id)->where('procedure_id', '!=', $p->id)->exists() || isset($keep[$id])) {
                $id = Str::lower(Str::random(10));
            }
            $keep[$id] = true;
            ProcedureFaq::updateOrCreate(['id' => $id], [...ProcedureFaq::attributesFromApi($f), 'procedure_id' => $p->id, 'position' => $i]);
        }
        ProcedureFaq::where('procedure_id', $p->id)->whereKeyNot(array_keys($keep))->delete();
    }

    // ---------- Images ----------

    /** Clears every slot that used this image and removes the uploaded file. */
    private static function forgetImage(Media $m): void
    {
        foreach ([Procedure::class, Branch::class, Article::class] as $model) {
            $model::where('image_id', $m->id)->update(['image_id' => null]);
        }
        $doctor = Setting::get('doctor');
        $changed = false;
        foreach (['portrait', 'heroImage', 'aboutImage'] as $slot) {
            if (($doctor[$slot] ?? null) === $m->id) {
                $doctor[$slot] = null;
                $changed = true;
            }
        }
        if ($changed) {
            Setting::put('doctor', $doctor);
        }
        if ($m->path) {
            Storage::disk('uploads')->delete($m->path);
        }
    }

    /** Saves an uploaded file (from a multipart form) and returns [public URL, path on disk]. */
    public static function storeUpload(\Illuminate\Http\UploadedFile $file): array
    {
        $ext = strtolower($file->guessExtension() ?: $file->getClientOriginalExtension() ?: 'jpg');
        $path = $file->storeAs('media/'.now()->format('Y/m'), Str::lower(Str::random(20)).'.'.$ext, 'uploads');

        return [Storage::disk('uploads')->url($path), $path];
    }

    /** The dashboard compresses images to WebP in the browser and may send them as data: URLs. */
    public static function storeDataUrl(string $url): array
    {
        if (! preg_match('#^data:image/(webp|jpeg|jpg|png|gif|avif);base64,(.+)$#s', $url, $m)) {
            abort(422, 'Unsupported image');
        }
        $bytes = base64_decode($m[2], true);
        if ($bytes === false || strlen($bytes) > 8 * 1024 * 1024) {
            abort(422, 'Image too large');
        }
        if (! @getimagesizefromstring($bytes) && $m[1] !== 'avif') {
            abort(422, 'Not an image');
        }
        $ext = $m[1] === 'jpeg' ? 'jpg' : $m[1];
        $path = 'media/'.now()->format('Y/m').'/'.Str::lower(Str::random(20)).'.'.$ext;
        Storage::disk('uploads')->put($path, $bytes);

        return [Storage::disk('uploads')->url($path), $path];
    }
}
