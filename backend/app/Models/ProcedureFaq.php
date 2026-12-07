<?php

namespace App\Models;

use App\Models\Concerns\ApiShape;
use Illuminate\Database\Eloquent\Model;

class ProcedureFaq extends Model
{
    use ApiShape;

    protected $table = 'procedure_faqs';

    protected static array $api = [
        'id' => 'id',
        'q' => 'q',
        'a' => 'a',
        'enabled' => 'enabled',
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
