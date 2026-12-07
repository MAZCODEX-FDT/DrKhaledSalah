<?php

namespace App\Models;

use App\Models\Concerns\ApiShape;
use Illuminate\Database\Eloquent\Model;

class ReviewRequest extends Model
{
    use ApiShape;

    protected static array $api = [
        'id' => 'id',
        'patientId' => 'patient_id',
        'branch' => 'branch',
        'sentAt' => 'sent_at',
        'status' => 'status',
        'rating' => 'rating',
    ];

    protected function casts(): array
    {
        return ['sent_at' => 'date:Y-m-d', 'rating' => 'integer'];
    }
}
