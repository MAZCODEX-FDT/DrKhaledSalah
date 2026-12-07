<?php

namespace App\Models;

use App\Models\Concerns\ApiShape;
use Illuminate\Database\Eloquent\Model;

class Stat extends Model
{
    use ApiShape;

    protected $table = 'stats';

    protected static array $api = [
        'id' => 'id',
        'value' => 'value',
        'suffix' => 'suffix',
        'label' => 'label',
        'enabled' => 'enabled',
        'source' => 'source',
    ];

    protected function casts(): array
    {
        return [
            'label' => 'array',
            'enabled' => 'boolean',
            'value' => 'integer',
        ];
    }
}
