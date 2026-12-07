<?php

namespace App\Models;

use App\Models\Concerns\ApiShape;
use Illuminate\Database\Eloquent\Model;

/** A lead: the website form, WhatsApp, social media or a call. */
class Inquiry extends Model
{
    use ApiShape;

    protected static array $api = [
        'id' => 'id',
        'name' => 'name',
        'phone' => 'phone',
        'childAge' => 'child_age',
        'branch' => 'branch',
        'procedure' => 'procedure',
        'preferredDay' => 'preferred_day',
        'source' => 'source',
        'stage' => 'stage',
        'message' => 'message',
        'createdAt' => 'created_on',
        'lastContact' => 'last_contact',
        'receivedAt' => 'received_at',
    ];

    protected function casts(): array
    {
        return ['name' => 'encrypted', 'phone' => 'encrypted', 'message' => 'encrypted',
            'created_on' => 'date:Y-m-d', 'last_contact' => 'date:Y-m-d', 'received_at' => 'datetime'];
    }
}
