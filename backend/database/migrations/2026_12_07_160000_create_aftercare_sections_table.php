<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/** "After circumcision" home-care sheet: same shape as the "Before your visit" guide. */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('aftercare_sections', function (Blueprint $t) {
            $t->string('id', 40)->primary();
            $t->unsignedInteger('position')->default(0);
            $t->boolean('enabled')->default(true);
            $t->json('title');
            $t->json('items');
            $t->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('aftercare_sections');
    }
};
