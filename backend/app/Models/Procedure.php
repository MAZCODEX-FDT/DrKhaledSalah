<?php

namespace App\Models;

use App\Models\Concerns\ApiShape;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/** A procedure page (circumcision, inguinal hernia…) with its own questions. */
class Procedure extends Model
{
    use ApiShape { toApi as baseToApi; }

    protected static array $api = [
        'id' => 'id',
        'slug' => 'slug',
        'name' => 'name',
        'short' => 'short',
        'hero' => 'hero',
        'what' => 'what',
        'signs' => 'signs',
        'approach' => 'approach',
        'steps' => 'steps',
        'tone' => 'tone',
        'enabled' => 'enabled',
        'image' => 'image_id',
        'video' => 'video',
    ];

    protected function casts(): array
    {
        return [
            'name' => 'array', 'short' => 'array', 'hero' => 'array', 'what' => 'array',
            'signs' => 'array', 'approach' => 'array', 'steps' => 'array', 'enabled' => 'boolean',
        ];
    }

    public function faqs(): HasMany
    {
        return $this->hasMany(ProcedureFaq::class)->orderBy('position');
    }

    public function toApi(): array
    {
        return [
            ...$this->baseToApi(),
            'index' => str_pad((string) ($this->position + 1), 2, '0', STR_PAD_LEFT),
            'faqs' => $this->faqs->map->toApi()->all(),
        ];
    }
}
