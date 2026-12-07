<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Media;
use App\Support\Content;
use Illuminate\Http\Request;

/**
 * REST for every kind of website content:
 * procedures, faqs, faq-categories, branches, stats, socials, videos, surgical-videos, guide, aftercare, articles, media.
 */
class ResourceController extends Controller
{
    // ---------- Public (only what is switched on) ----------

    public function publicIndex(string $type)
    {
        abort_if($type === 'media', 404);
        $q = Content::query($type)->where('enabled', true);
        if ($type === 'procedures') {
            $q->with(['faqs' => fn ($f) => $f->where('enabled', true)]);
        }
        if ($type === 'articles') {
            $q->where(fn ($w) => $w->whereNull('date')->orWhere('date', '<=', now('Africa/Cairo')->toDateString()));
        }

        return ['data' => $q->get()->map->toApi()->values()];
    }

    public function publicShow(string $slug)
    {
        $type = request()->route('type');
        abort_unless(in_array($type, ['procedures', 'articles'], true), 404);
        $q = Content::query($type)->where('enabled', true)->where('slug', $slug);
        if ($type === 'articles') {
            $q->where(fn ($w) => $w->whereNull('date')->orWhere('date', '<=', now('Africa/Cairo')->toDateString()));
        }

        return ['data' => $q->firstOrFail()->toApi()];
    }

    // ---------- Dashboard ----------

    public function index(string $type)
    {
        $q = Content::query($type);
        if ($type === 'procedures') {
            $q->with('faqs');
        }

        return ['data' => $q->get()->map->toApi()->values()];
    }

    public function store(Request $r, string $type)
    {
        $item = $this->item($r);

        return response()->json(['data' => $this->fresh($type, Content::upsert($type, $item, $r->integer('position', -1) >= 0 ? $r->integer('position') : null))], 201);
    }

    public function update(Request $r, string $id)
    {
        $type = $r->route('type');
        $item = [...$this->item($r), 'id' => $id];

        return ['data' => $this->fresh($type, Content::upsert($type, $item, $r->has('position') ? $r->integer('position') : null))];
    }

    public function destroy(string $id)
    {
        $type = request()->route('type');
        Content::delete($type, $id);

        return response()->noContent();
    }

    /** Body: {"ids": ["id1", "id2", ...]} in the new order. */
    public function reorder(Request $r, string $type)
    {
        $ids = $r->validate(['ids' => 'required|array', 'ids.*' => 'string|max:40'])['ids'];
        Content::reorder($type, $ids);

        return response()->noContent();
    }

    /** Image upload as a file (multipart/form-data: file, alt_ar, alt_en). */
    public function upload(Request $r)
    {
        $r->validate(['file' => 'required|file|image|max:8192', 'alt_ar' => 'nullable|string|max:300', 'alt_en' => 'nullable|string|max:300', 'id' => 'nullable|string|max:40']);
        [$src, $path] = Content::storeUpload($r->file('file'));
        $m = Content::upsert('media', [
            'id' => $r->input('id'), 'name' => $r->file('file')->getClientOriginalName(), 'src' => $src,
            'alt' => ['ar' => (string) $r->input('alt_ar', ''), 'en' => (string) $r->input('alt_en', '')], 'enabled' => true, 'stock' => false,
        ], 0);
        Media::whereKey($m->id)->update(['path' => $path]);
        Content::reorder('media', [$m->id, ...Content::query('media')->whereKeyNot($m->id)->pluck('id')->all()]);

        return response()->json(['data' => $m->refresh()->toApi()], 201);
    }

    private function item(Request $r): array
    {
        $item = $r->input('item', $r->except(['position']));
        abort_unless(is_array($item), 422, 'Send the item as JSON');

        return $item;
    }

    private function fresh(string $type, $row): array
    {
        return ($type === 'procedures' ? $row->load('faqs') : $row)->toApi();
    }
}
