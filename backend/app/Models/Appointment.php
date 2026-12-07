<?php

namespace App\Models;

use App\Models\Concerns\ApiShape;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Appointment extends Model
{
    use ApiShape;

    protected static array $api = [
        'id' => 'id',
        'patientId' => 'patient_id',
        'branch' => 'branch',
        'type' => 'type',
        'kind' => 'kind',
        'date' => 'date',
        'time' => 'time',
        'status' => 'status',
        'notes' => 'notes',
    ];

    protected function casts(): array
    {
        return ['notes' => 'encrypted', 'date' => 'date:Y-m-d'];
    }

    public function patient(): BelongsTo
    {
        return $this->belongsTo(Patient::class);
    }
}
