<?php

namespace App\Models;

use App\Models\Concerns\ApiShape;
use Illuminate\Database\Eloquent\Model;

class Article extends Model
{
    use ApiShape;

    protected $table = 'articles';

    protected static array $api = [
        'id' => 'id',
        'slug' => 'slug',
        'title' => 'title',
        'excerpt' => 'excerpt',
        'body' => 'body',
        'image' => 'image_id',
        'procedure' => 'procedure',
        'date' => 'date',
        'enabled' => 'enabled',
    ];

    protected function casts(): array
    {
        return [
            'title' => 'array',
            'excerpt' => 'array',
            'body' => 'array',
            'enabled' => 'boolean',
            'date' => 'date:Y-m-d',
        ];
    }
}
