<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Support\Content;
use App\Support\Sync;
use Illuminate\Http\Request;

/** The whole website content in one response, plus the YouTube and Google refresh buttons. */
class ContentController extends Controller
{
    /** Public: what the website shows (API keys and hidden reviews removed). Null before the first publish. */
    public function show()
    {
        return response()->json(['content' => Content::toArray()])->header('Cache-Control', 'no-cache');
    }

    /** Dashboard: includes the API keys typed in the dashboard and whether the server has its own keys. */
    public function admin()
    {
        return [
            'content' => Content::toArray(admin: true),
            'serverKeys' => ['youtube' => (bool) config('services.youtube.key'), 'places' => (bool) config('services.google_places.key')],
        ];
    }

    /** Writes the whole content at once (first publish, "reset", bulk changes). Rows not in it are deleted. */
    public function replace(Request $r)
    {
        $r->validate(['content' => 'required|array', 'content.version' => 'required|integer', 'content.doctor' => 'required|array']);
        Content::replace($r->input('content'));

        return ['content' => Content::toArray(admin: true)];
    }

    public function syncYoutube()
    {
        return $this->run(fn () => ['added' => Sync::youtube('main')]);
    }

    public function syncYoutubeSurgical()
    {
        return $this->run(fn () => ['added' => Sync::youtube('surgical')]);
    }

    public function syncGoogle()
    {
        return $this->run(fn () => Sync::google() ?? []);
    }

    public function places(Request $r)
    {
        $q = $r->validate(['q' => 'required|string|max:120'])['q'];
        try {
            return ['places' => Sync::findPlaces($q)];
        } catch (\Throwable $e) {
            return response()->json(['message' => $e->getMessage()], 422);
        }
    }

    private function run(\Closure $fn)
    {
        try {
            $out = $fn();
        } catch (\Throwable $e) {
            report($e);

            return response()->json(['message' => $e->getMessage(), 'content' => Content::toArray(admin: true)], 422);
        }

        return [...$out, 'content' => Content::toArray(admin: true)];
    }
}
