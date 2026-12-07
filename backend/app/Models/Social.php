<?php

namespace App\Models;

use App\Models\Concerns\ApiShape;
use Illuminate\Database\Eloquent\Model;

class Social extends Model
{
    use ApiShape;

    protected $table = 'socials';

    protected static array $api = [
        'id' => 'id',
        'platform' => 'platform',
        'label' => 'label',
        'url' => 'url',
        'enabled' => 'enabled',
    ];

    protected function casts(): array
    {
        return [
            'enabled' => 'boolean',
        ];
    }
}
