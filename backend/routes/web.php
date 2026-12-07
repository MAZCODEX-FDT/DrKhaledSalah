<?php

use App\Models\Article;
use App\Models\Procedure;
use Illuminate\Support\Facades\Route;

// Built from the current content, so new procedures and articles appear without a redeploy
Route::get('/sitemap.xml', function () {
    $site = rtrim(config('app.url'), '/');
    $paths = [['/', '1.0'], ['/about', '0.8'], ['/procedures', '0.9'], ['/branches', '0.8'], ['/book', '0.9'],
        ['/before-your-visit', '0.7'], ['/after-circumcision', '0.6'], ['/faq', '0.7'], ['/videos', '0.6'], ['/articles', '0.6'], ['/contact', '0.6']];
    foreach (Procedure::where('enabled', true)->orderBy('position')->pluck('slug') as $slug) {
        $paths[] = ['/procedures/'.$slug, '0.8'];
    }
    // scheduled articles (date still ahead, Cairo time) join the sitemap on their day
    $cairoToday = now('Africa/Cairo')->toDateString();
    foreach (Article::where('enabled', true)->where('slug', '!=', '')->where(fn ($q) => $q->whereNull('date')->orWhere('date', '<=', $cairoToday))->orderBy('position')->pluck('slug') as $slug) {
        $paths[] = ['/articles/'.$slug, '0.5'];
    }
    $today = now()->toDateString();
    $urls = implode("\n", array_map(fn ($p) => "  <url><loc>{$site}".e($p[0])."</loc><lastmod>{$today}</lastmod><priority>{$p[1]}</priority></url>", $paths));

    return response("<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n{$urls}\n</urlset>\n", 200, ['Content-Type' => 'application/xml']);
});

Route::get('/robots.txt', fn () => response("User-agent: *\nDisallow: /dashboard\nDisallow: /api/\n\nSitemap: ".rtrim(config('app.url'), '/')."/sitemap.xml\n", 200, ['Content-Type' => 'text/plain']));

// Everything else is the React app (it handles its own routes, including /dashboard)
Route::fallback(function () {
    $spa = resource_path('spa/index.html');
    abort_unless(is_file($spa), 503, 'Website build missing: run "npm run build:server" in the project root');

    return response()->file($spa, ['Content-Type' => 'text/html; charset=UTF-8', 'Cache-Control' => 'no-cache']);
});
