<?php

namespace App\Models\Concerns;

/**
 * Maps a table row to the JSON shape the React app uses (camelCase, ar/en objects) and back.
 *
 * Each model lists `protected static array $api = ['apiKey' => 'column', ...]`.
 * The row's string id is always "id"; `position` is set from the list order.
 */
trait ApiShape
{
    /** String ids made by the dashboard; every column can be filled (the API whitelists keys through $api). */
    public function initializeApiShape(): void
    {
        $this->incrementing = false;
        $this->keyType = 'string';
        $this->guarded = [];
    }

    public function toApi(): array
    {
        $out = [];
        foreach (static::$api as $key => $column) {
            $v = $this->getAttribute($column);
            if ($v instanceof \DateTimeInterface) {
                $v = in_array($column, ['created_at', 'updated_at', 'received_at'], true)
                    ? \Illuminate\Support\Carbon::instance($v)->toIso8601ZuluString() : $v->format('Y-m-d');
            }
            $out[$key] = $v;
        }

        return $out;
    }

    /** Column values from an item sent by the dashboard. Keys it did not send are left out (so a partial update keeps them). */
    public static function attributesFromApi(array $item): array
    {
        $attrs = [];
        foreach (static::$api as $key => $column) {
            if ($key !== 'id' && array_key_exists($key, $item)) {
                $attrs[$column] = $item[$key];
            }
        }

        return $attrs;
    }
}
