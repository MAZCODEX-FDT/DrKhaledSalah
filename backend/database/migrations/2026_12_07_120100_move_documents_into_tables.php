<?php

use App\Models\Appointment;
use App\Models\Inquiry;
use App\Models\Patient;
use App\Models\ReviewRequest;
use App\Models\Setting;
use App\Support\Content;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

/**
 * The first version kept everything in two JSON rows ("documents" table). This moves any saved data
 * into the real tables, then drops the old table. On a fresh install there is nothing to move.
 */
return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('documents')) {
            return;
        }
        $content = DB::table('documents')->where('key', 'content')->value('data');
        if ($content && ($doc = json_decode($content, true))) {
            Content::replace($doc);
        }
        $dash = DB::table('documents')->where('key', 'dashboard')->value('data');
        if ($dash && ($d = json_decode(Crypt::decryptString($dash), true))) {
            foreach ($d['patients'] ?? [] as $p) {
                Patient::create(['id' => $p['id'], ...Patient::attributesFromApi($p), 'birth_date' => ($p['birthDate'] ?? '') ?: null, 'notes' => $p['notes'] ?? '']);
            }
            foreach ($d['appointments'] ?? [] as $a) {
                if (Patient::whereKey($a['patientId'] ?? '')->exists()) {
                    Appointment::create(['id' => $a['id'], ...Appointment::attributesFromApi($a), 'notes' => $a['notes'] ?? '']);
                }
            }
            foreach ($d['inquiries'] ?? [] as $q) {
                Inquiry::create(['id' => $q['id'], ...Inquiry::attributesFromApi($q), 'message' => $q['message'] ?? '']);
            }
            foreach ($d['reviews'] ?? [] as $r) {
                if (Patient::whereKey($r['patientId'] ?? '')->exists()) {
                    ReviewRequest::create(['id' => $r['id'], ...ReviewRequest::attributesFromApi($r)]);
                }
            }
            if (isset($d['settings'])) {
                Setting::put('dashboard', $d['settings']);
            }
        }
        Schema::drop('documents');
    }

    public function down(): void
    {
        // Data now lives in the real tables; nothing to undo.
    }
};
