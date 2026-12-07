<?php

namespace App\Models;

use App\Models\Concerns\ApiShape;
use Illuminate\Database\Eloquent\Model;

class Media extends Model
{
    use ApiShape;

    protected $table = 'media';

    protected static array $api = [
        'id' => 'id',
        'name' => 'name',
        'src' => 'src',
        'alt' => 'alt',
        'enabled' => 'enabled',
        'stock' => 'stock',
        'stockKey' => 'stock_key',
        'createdAt' => 'created_at',
    ];

    protected function casts(): array
    {
        return [
            'alt' => 'array',
            'enabled' => 'boolean',
            'stock' => 'boolean',
        ];
    }
}
