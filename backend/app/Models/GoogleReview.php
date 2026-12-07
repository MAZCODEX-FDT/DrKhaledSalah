<?php

namespace App\Models;

use App\Models\Concerns\ApiShape;
use Illuminate\Database\Eloquent\Model;

class GoogleReview extends Model
{
    use ApiShape;

    protected $table = 'google_reviews';

    protected static array $api = [
        'id' => 'id',
        'author' => 'author',
        'photo' => 'photo',
        'rating' => 'rating',
        'text' => 'text',
        'lang' => 'lang',
        'time' => 'time',
        'when' => 'when_text',
        'hidden' => 'hidden',
    ];

    protected function casts(): array
    {
        return [
            'hidden' => 'boolean',
            'rating' => 'integer',
        ];
    }
}
