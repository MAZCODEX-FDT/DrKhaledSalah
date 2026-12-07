<?php

namespace App\Models;

use App\Models\Concerns\ApiShape;
use Illuminate\Database\Eloquent\Model;

class FaqCategory extends Model
{
    use ApiShape;

    protected $table = 'faq_categories';

    protected static array $api = [
        'id' => 'id',
        'name' => 'name',
        'enabled' => 'enabled',
    ];

    protected function casts(): array
    {
        return [
            'name' => 'array',
            'enabled' => 'boolean',
        ];
    }
}
