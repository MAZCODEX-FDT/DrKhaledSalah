<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ContentController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\ResourceController;
use App\Http\Controllers\Api\SettingsController;
use Illuminate\Support\Facades\Route;

$content = ['procedures', 'faqs', 'faq-categories', 'branches', 'stats', 'socials', 'videos', 'surgical-videos', 'guide', 'aftercare', 'articles', 'media'];
$clinic = ['patients', 'appointments', 'inquiries', 'review-requests'];

/** Standard REST routes for each type: GET list, POST create, PUT /{id} create-or-update, DELETE /{id}. */
$rest = function (array $types, string $controller, bool $order = false) {
    foreach ($types as $type) {
        if ($order) {
            Route::put("/{$type}/order", [$controller, 'reorder'])->defaults('type', $type);
        }
        Route::get("/{$type}", [$controller, 'index'])->defaults('type', $type);
        Route::post("/{$type}", [$controller, 'store'])->defaults('type', $type);
        Route::put("/{$type}/{id}", [$controller, 'update'])->defaults('type', $type);
        Route::delete("/{$type}/{id}", [$controller, 'destroy'])->defaults('type', $type);
    }
};

// ---------- Public website ----------
Route::get('/content', [ContentController::class, 'show']);
foreach (array_diff($content, ['media']) as $type) {
    Route::get("/{$type}", [ResourceController::class, 'publicIndex'])->defaults('type', $type);
}
foreach (['procedures', 'articles'] as $type) {
    Route::get("/{$type}/{slug}", [ResourceController::class, 'publicShow'])->defaults('type', $type);
}
// Booking form → a new lead in Dashboard → Inquiries
Route::post('/inquiries', [DashboardController::class, 'lead'])->middleware('throttle:6,1');

// ---------- Dashboard sign-in ----------
Route::post('/login', [AuthController::class, 'login'])->middleware('throttle:5,1');

Route::middleware('auth:sanctum')->prefix('admin')->group(function () use ($content, $clinic, $rest) {
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::put('/password', [AuthController::class, 'password']);

    // Website content
    Route::get('/content', [ContentController::class, 'admin']);
    Route::put('/content', [ContentController::class, 'replace']);
    Route::put('/settings/{key}', [SettingsController::class, 'update'])->where('key', 'doctor|contact|youtube|surgical|google|tracking|meta');
    Route::post('/media/upload', [ResourceController::class, 'upload']);
    $rest($content, ResourceController::class, order: true);

    // YouTube and Google
    Route::post('/sync/youtube', [ContentController::class, 'syncYoutube'])->middleware('throttle:10,1');
    Route::post('/sync/youtube-surgical', [ContentController::class, 'syncYoutubeSurgical'])->middleware('throttle:10,1');
    Route::post('/sync/google', [ContentController::class, 'syncGoogle'])->middleware('throttle:10,1');
    Route::get('/places', [ContentController::class, 'places'])->middleware('throttle:20,1');

    // Clinic: patients, appointments, leads, review requests
    Route::get('/dashboard', [DashboardController::class, 'show']);
    Route::put('/dashboard/settings', [DashboardController::class, 'settings']);
    Route::post('/inquiries/{id}/convert', [DashboardController::class, 'convert']);
    $rest($clinic, DashboardController::class);
});
