<?php

namespace App\Models;

use App\Models\Concerns\ApiShape;
use Illuminate\Database\Eloquent\Model;

class Faq extends Model
{
    use ApiShape;

    protected $table = 'faqs';

    protected static array $api = [
        'id' => 'id',
        'q' => 'q',
        'a' => 'a',
        'enabled' => 'enabled',
        'category' => 'category_id',
    ];

    protected function casts(): array
    {
        return [
            'q' => 'array',
            'a' => 'array',
            'enabled' => 'boolean',
        ];
    }
}
