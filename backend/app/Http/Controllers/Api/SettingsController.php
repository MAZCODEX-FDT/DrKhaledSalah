<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Support\Content;
use Illuminate\Http\Request;

/** doctor, contact, youtube, surgical, google, tracking: partial updates (send only what changed). */
class SettingsController extends Controller
{
    public function update(Request $r, string $key)
    {
        $patch = $r->all();
        abort_unless(is_array($patch) && $patch, 422, 'Nothing to save');
        Content::patchSetting($key, $patch);
        $doc = Content::toArray(admin: true);

        return ['data' => $doc[$key] ?? null];
    }
}
