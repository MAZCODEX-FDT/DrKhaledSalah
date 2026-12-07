<?php

namespace App\Models;

use App\Models\Concerns\ApiShape;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Patient extends Model
{
    use ApiShape;

    protected static array $api = [
        'id' => 'id',
        'childName' => 'child_name',
        'guardian' => 'guardian',
        'phone' => 'phone',
        'birthDate' => 'birth_date',
        'gender' => 'gender',
        'branch' => 'branch',
        'procedure' => 'procedure',
        'notes' => 'notes',
        'createdAt' => 'created_on',
    ];

    protected function casts(): array
    {
        // Health data: names, phone and notes are encrypted at rest with APP_KEY
        return ['child_name' => 'encrypted', 'guardian' => 'encrypted', 'phone' => 'encrypted', 'notes' => 'encrypted',
            'birth_date' => 'date:Y-m-d', 'created_on' => 'date:Y-m-d'];
    }

    public function appointments(): HasMany
    {
        return $this->hasMany(Appointment::class);
    }
}
