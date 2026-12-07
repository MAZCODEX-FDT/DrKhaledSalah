<?php

namespace App\Models;

use App\Models\Concerns\ApiShape;
use Illuminate\Database\Eloquent\Model;

class Video extends Model
{
    use ApiShape;

    protected $table = 'videos';

    protected static array $api = [
        'id' => 'id',
        'title' => 'title',
        'url' => 'url',
        'views' => 'views',
        'featured' => 'featured',
        'enabled' => 'enabled',
        'viewCount' => 'view_count',
        'published' => 'published',
        'addedAt' => 'added_at',
    ];

    protected static function booted(): void
    {
        static::saving(fn (Video $v) => $v->youtube_id = \App\Support\Sync::youtubeId((string) $v->url));
    }

    protected function casts(): array
    {
        return [
            'title' => 'array',
            'enabled' => 'boolean',
            'featured' => 'boolean',
            'view_count' => 'integer',
        ];
    }
}
