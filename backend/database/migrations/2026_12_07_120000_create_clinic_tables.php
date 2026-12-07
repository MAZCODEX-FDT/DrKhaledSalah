<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * The clinic's real tables: one per kind of website content, plus patients, appointments, leads and review requests.
 *
 * - Ids are short strings made by the dashboard (or the slug, for branches), so the React app can create rows offline-first.
 * - Bilingual text is stored as JSON {"ar": "...", "en": "..."}.
 * - `position` keeps the order chosen in the dashboard.
 * - Names, phone numbers and notes of patients and families are encrypted with APP_KEY (Laravel "encrypted" casts).
 */
return new class extends Migration
{
    public function up(): void
    {
        // ---------- Website content ----------

        Schema::create('settings', function (Blueprint $t) {
            $t->string('key', 60)->primary(); // doctor, contact, youtube, surgical, google, tracking, meta, dashboard, secrets
            $t->json('value');
            $t->timestamps();
        });

        Schema::create('media', function (Blueprint $t) {
            $t->string('id', 40)->primary();
            $t->string('name');
            $t->text('src');                  // public URL (uploads/...) or a built-in /photos/... path
            $t->string('path')->nullable();   // file on the uploads disk, deleted with the row
            $t->json('alt');
            $t->boolean('enabled')->default(true);
            $t->boolean('stock')->default(false);
            $t->string('stock_key', 80)->nullable();
            $t->unsignedInteger('position')->default(0);
            $t->timestamps();
        });

        Schema::create('procedures', function (Blueprint $t) {
            $t->string('id', 40)->primary();
            $t->string('slug', 120)->unique();
            $t->unsignedInteger('position')->default(0);
            $t->boolean('enabled')->default(true);
            $t->string('tone', 20)->default('#2f6fd1');
            $t->string('image_id', 40)->nullable();
            $t->string('video')->default('');
            $t->json('name');
            $t->json('short');
            $t->json('hero');
            $t->json('what');
            $t->json('signs');
            $t->json('approach');
            $t->json('steps');
            $t->timestamps();
        });

        Schema::create('procedure_faqs', function (Blueprint $t) {
            $t->string('id', 40)->primary();
            $t->string('procedure_id', 40);
            $t->unsignedInteger('position')->default(0);
            $t->boolean('enabled')->default(true);
            $t->json('q');
            $t->json('a');
            $t->timestamps();
            $t->foreign('procedure_id')->references('id')->on('procedures')->cascadeOnDelete()->cascadeOnUpdate();
        });

        Schema::create('faq_categories', function (Blueprint $t) {
            $t->string('id', 40)->primary();
            $t->unsignedInteger('position')->default(0);
            $t->boolean('enabled')->default(true);
            $t->json('name');
            $t->timestamps();
        });

        Schema::create('faqs', function (Blueprint $t) {
            $t->string('id', 40)->primary();
            $t->string('category_id', 40)->nullable();
            $t->unsignedInteger('position')->default(0);
            $t->boolean('enabled')->default(true);
            $t->json('q');
            $t->json('a');
            $t->timestamps();
            $t->foreign('category_id')->references('id')->on('faq_categories')->nullOnDelete()->cascadeOnUpdate();
        });

        Schema::create('branches', function (Blueprint $t) {
            $t->string('id', 40)->primary(); // tagamoa, giza
            $t->unsignedInteger('position')->default(0);
            $t->boolean('enabled')->default(true);
            $t->boolean('primary')->default(false);
            $t->string('image_id', 40)->nullable();
            $t->json('name');
            $t->json('area');
            $t->json('address');
            $t->json('hours');
            $t->json('serves');
            $t->string('whatsapp', 30);
            $t->string('phone', 40);
            $t->text('map');
            $t->decimal('lat', 10, 7)->nullable();
            $t->decimal('lng', 10, 7)->nullable();
            $t->timestamps();
        });

        Schema::create('stats', function (Blueprint $t) {
            $t->string('id', 40)->primary();
            $t->unsignedInteger('position')->default(0);
            $t->boolean('enabled')->default(true);
            $t->integer('value')->default(0);
            $t->string('suffix', 10)->default('');
            $t->string('source', 20)->nullable(); // "google" = filled live from the Google listing
            $t->json('label');
            $t->timestamps();
        });

        Schema::create('socials', function (Blueprint $t) {
            $t->string('id', 40)->primary();
            $t->unsignedInteger('position')->default(0);
            $t->boolean('enabled')->default(true);
            $t->string('platform', 30);
            $t->string('label', 120)->default('');
            $t->text('url');
            $t->timestamps();
        });

        Schema::create('videos', function (Blueprint $t) {
            $t->string('id', 40)->primary();
            $t->string('channel', 20)->default('main'); // main = the doctor's explanations, surgical = operations channel
            $t->string('youtube_id', 20)->default('');
            $t->unsignedInteger('position')->default(0);
            $t->boolean('enabled')->default(true);
            $t->boolean('featured')->default(false);
            $t->text('url');
            $t->json('title');
            $t->string('views', 20)->default('');
            $t->unsignedBigInteger('view_count')->nullable();
            $t->string('published', 40)->nullable();
            $t->string('added_at', 40)->nullable();
            $t->timestamps();
            $t->index(['channel', 'position']);
            $t->index('youtube_id');
        });

        Schema::create('guide_sections', function (Blueprint $t) {
            $t->string('id', 40)->primary();
            $t->unsignedInteger('position')->default(0);
            $t->boolean('enabled')->default(true);
            $t->json('title');
            $t->json('items');
            $t->timestamps();
        });

        Schema::create('articles', function (Blueprint $t) {
            $t->string('id', 40)->primary();
            $t->string('slug', 160)->index();
            $t->unsignedInteger('position')->default(0);
            $t->boolean('enabled')->default(true);
            $t->date('date')->nullable(); // a date ahead of today (Cairo) keeps the article scheduled
            $t->string('image_id', 40)->nullable();
            $t->string('procedure', 120)->default('');
            $t->json('title');
            $t->json('excerpt');
            $t->json('body');
            $t->timestamps();
        });

        Schema::create('google_reviews', function (Blueprint $t) {
            $t->string('id', 191)->primary(); // Google's review name
            $t->string('author')->default('');
            $t->text('photo')->nullable();
            $t->unsignedTinyInteger('rating')->default(0);
            $t->text('text')->nullable();
            $t->string('lang', 10)->default('');
            $t->string('time', 40)->default('');
            $t->string('when_text', 80)->default('');
            $t->boolean('hidden')->default(false);
            $t->timestamps();
        });

        // ---------- Clinic dashboard (health data: encrypted columns are text) ----------

        Schema::create('patients', function (Blueprint $t) {
            $t->string('id', 40)->primary();
            $t->text('child_name');
            $t->text('guardian');
            $t->text('phone');
            $t->date('birth_date')->nullable();
            $t->string('gender', 10)->default('male');
            $t->string('branch', 40);
            $t->string('procedure', 120);
            $t->text('notes')->nullable();
            $t->date('created_on');
            $t->timestamps();
        });

        Schema::create('appointments', function (Blueprint $t) {
            $t->string('id', 40)->primary();
            $t->string('patient_id', 40);
            $t->string('branch', 40);
            $t->string('type', 120);
            $t->string('kind', 20)->default('consultation');
            $t->date('date');
            $t->string('time', 5)->default(''); // surgeries keep a time; clinic visits are by order of arrival
            $t->string('status', 20)->default('scheduled');
            $t->text('notes')->nullable();
            $t->timestamps();
            $t->index('date');
            $t->foreign('patient_id')->references('id')->on('patients')->cascadeOnDelete();
        });

        // Leads from the website form, WhatsApp, social media and calls
        Schema::create('inquiries', function (Blueprint $t) {
            $t->string('id', 40)->primary();
            $t->text('name');
            $t->text('phone');
            $t->string('child_age', 40)->default('');
            $t->string('branch', 40);
            $t->string('procedure', 120);
            $t->string('preferred_day', 40)->default(''); // a day only, never a clock time (entry by order of arrival)
            $t->string('source', 20)->default('website');
            $t->string('stage', 20)->default('new');
            $t->text('message')->nullable();
            $t->date('created_on');
            $t->date('last_contact');
            $t->timestamp('received_at')->nullable();
            $t->timestamps();
            $t->index('stage');
        });

        Schema::create('review_requests', function (Blueprint $t) {
            $t->string('id', 40)->primary();
            $t->string('patient_id', 40);
            $t->string('branch', 40);
            $t->date('sent_at');
            $t->string('status', 20)->default('sent');
            $t->unsignedTinyInteger('rating')->nullable();
            $t->timestamps();
            $t->foreign('patient_id')->references('id')->on('patients')->cascadeOnDelete();
        });
    }

    public function down(): void
    {
        foreach (['review_requests', 'inquiries', 'appointments', 'patients', 'google_reviews', 'articles', 'guide_sections', 'videos',
            'socials', 'stats', 'branches', 'faqs', 'faq_categories', 'procedure_faqs', 'procedures', 'media', 'settings'] as $table) {
            Schema::dropIfExists($table);
        }
    }
};
