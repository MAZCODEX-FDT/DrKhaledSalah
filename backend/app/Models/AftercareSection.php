<?php

namespace App\Models;

use App\Models\Concerns\ApiShape;
use Illuminate\Database\Eloquent\Model;

class AftercareSection extends Model
{
    use ApiShape;

    protected $table = 'aftercare_sections';

    protected static array $api = [
        'id' => 'id',
        'title' => 'title',
        'items' => 'items',
        'enabled' => 'enabled',
    ];

    protected function casts(): array
    {
        return [
            'title' => 'array',
            'items' => 'array',
            'enabled' => 'boolean',
        ];
    }
}
