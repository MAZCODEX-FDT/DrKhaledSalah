<?php

namespace App\Models;

use App\Models\Concerns\ApiShape;
use Illuminate\Database\Eloquent\Model;

class Branch extends Model
{
    use ApiShape;

    protected $table = 'branches';

    protected static array $api = [
        'id' => 'id',
        'primary' => 'primary',
        'name' => 'name',
        'area' => 'area',
        'address' => 'address',
        'hours' => 'hours',
        'whatsapp' => 'whatsapp',
        'phone' => 'phone',
        'map' => 'map',
        'lat' => 'lat',
        'lng' => 'lng',
        'serves' => 'serves',
        'enabled' => 'enabled',
        'image' => 'image_id',
    ];

    protected function casts(): array
    {
        return [
            'name' => 'array',
            'area' => 'array',
            'address' => 'array',
            'hours' => 'array',
            'serves' => 'array',
            'enabled' => 'boolean',
            'primary' => 'boolean',
            'lat' => 'float',
            'lng' => 'float',
        ];
    }
}
