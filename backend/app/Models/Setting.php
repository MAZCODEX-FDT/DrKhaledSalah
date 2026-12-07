<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Crypt;

/**
 * Single-record content: doctor, contact, youtube, surgical, google, tracking, meta, dashboard.
 * "secrets" (the API keys typed in the dashboard) is stored encrypted and never sent to visitors.
 */
class Setting extends Model
{
    public $incrementing = false;

    protected $primaryKey = 'key';

    protected $keyType = 'string';

    protected $guarded = [];

    protected function casts(): array
    {
        return ['value' => 'array'];
    }

    public static function get(string $key, array $default = []): array
    {
        $row = static::find($key);
        if (! $row) {
            return $default;
        }
        $v = $row->value;
        if ($key === 'secrets' && isset($v['enc'])) {
            $v = json_decode(Crypt::decryptString($v['enc']), true) ?: [];
        }

        return array_merge($default, $v ?? []);
    }

    public static function put(string $key, array $value): array
    {
        $stored = $key === 'secrets' ? ['enc' => Crypt::encryptString(json_encode($value))] : $value;
        static::updateOrCreate(['key' => $key], ['value' => $stored]);

        return $value;
    }

    /** Merge a partial update into a setting. */
    public static function patch(string $key, array $patch): array
    {
        return static::put($key, array_merge(static::get($key), $patch));
    }
}
