<?php

namespace Tests\Feature;

use App\Models\Inquiry;
use App\Models\Patient;
use App\Models\User;
use App\Support\Content;
use App\Support\Sync;
use Database\Seeders\ContentSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class ApiTest extends TestCase
{
    use RefreshDatabase;

    private function admin(): array
    {
        $u = User::create(['name' => 'Staff', 'email' => 'staff@example.com', 'password' => 'long-password-1']);

        return ['Authorization' => 'Bearer '.$u->createToken('t')->plainTextToken];
    }

    public function test_seeded_content_is_public_without_secrets(): void
    {
        $this->seed(ContentSeeder::class);
        Content::patchSetting('youtube', ['apiKey' => 'AIza-secret']);
        $r = $this->getJson('/api/content')->assertOk();
        $this->assertCount(16, $r->json('content.surgeries'));
        $this->assertSame('', $r->json('content.youtube.apiKey'));
        $this->assertSame('tagamoa', $r->json('content.branches.0.id'));
        $this->assertCount(7, $r->json('content.aftercare'));
        $this->assertCount(7, $this->getJson('/api/aftercare')->assertOk()->json('data'));
        $this->getJson('/api/procedures/circumcision')->assertOk()->assertJsonPath('data.slug', 'circumcision');
        // scheduled articles stay hidden until their day
        $future = collect(json_decode(file_get_contents(database_path('seeders/data/content.json')), true)['articles'])->firstWhere(fn ($a) => $a['date'] > now('Africa/Cairo')->toDateString());
        if ($future) {
            $this->getJson('/api/articles/'.$future['slug'])->assertNotFound();
        }
        $this->getJson('/api/admin/content')->assertUnauthorized();
        $this->getJson('/api/admin/content', $this->admin())->assertOk()->assertJsonPath('content.youtube.apiKey', 'AIza-secret');
        // the key is encrypted at rest
        $this->assertStringNotContainsString('AIza-secret', DB::table('settings')->where('key', 'secrets')->value('value'));
    }

    public function test_dashboard_edits_each_content_type(): void
    {
        $this->seed(ContentSeeder::class);
        $h = $this->admin();
        $p = $this->getJson('/api/admin/procedures', $h)->json('data.0');
        $p['name']['ar'] = 'اسم جديد';
        $p['faqs'][] = ['id' => 'newq', 'q' => ['ar' => 'س', 'en' => 'Q'], 'a' => ['ar' => 'ج', 'en' => 'A'], 'enabled' => true];
        $this->putJson('/api/admin/procedures/'.$p['id'], $p, $h)->assertOk()->assertJsonPath('data.name.ar', 'اسم جديد');
        $this->assertDatabaseHas('procedure_faqs', ['id' => 'newq', 'procedure_id' => $p['id']]);

        $this->putJson('/api/admin/faq-categories/cat1', ['name' => ['ar' => 'قسم', 'en' => 'Cat'], 'enabled' => true], $h)->assertOk();
        $this->putJson('/api/admin/faqs/f1', ['q' => ['ar' => 'س', 'en' => 'Q'], 'a' => ['ar' => 'ج', 'en' => 'A'], 'enabled' => true, 'category' => 'cat1'], $h)->assertOk();
        $this->deleteJson('/api/admin/faq-categories/cat1', [], $h)->assertNoContent();
        $this->assertDatabaseHas('faqs', ['id' => 'f1', 'category_id' => null]);

        $ids = $this->getJson('/api/admin/branches', $h)->json('data.*.id');
        $this->putJson('/api/admin/branches/order', ['ids' => array_reverse($ids)], $h)->assertNoContent();
        $this->assertSame(array_reverse($ids), $this->getJson('/api/branches')->json('data.*.id'));

        $this->putJson('/api/admin/aftercare/ac1', ['title' => ['ar' => 'قسم', 'en' => 'Section'], 'items' => ['ar' => 'نقطة', 'en' => 'Point'], 'enabled' => false], $h)->assertOk();
        $this->assertDatabaseHas('aftercare_sections', ['id' => 'ac1', 'enabled' => false]);
        $this->assertCount(7, $this->getJson('/api/aftercare')->json('data'));

        $this->putJson('/api/admin/settings/doctor', ['name' => ['ar' => 'د. خالد صلاح', 'en' => 'Dr. Khaled Salah'], 'portrait' => null], $h)->assertOk();
        $this->putJson('/api/admin/settings/secrets', ['x' => 1], $h)->assertClientError();

        $this->putJson('/api/admin/videos/v1', ['url' => 'https://youtu.be/abcdefghijk', 'title' => ['ar' => 'ف', 'en' => 'V'], 'views' => '', 'featured' => true, 'enabled' => true], $h)->assertOk();
        $this->assertDatabaseHas('videos', ['id' => 'v1', 'youtube_id' => 'abcdefghijk', 'channel' => 'main']);
        $this->assertSame(1, DB::table('videos')->where('featured', true)->count());
    }

    public function test_image_upload_and_delete_clears_slots(): void
    {
        Storage::fake('uploads');
        $this->seed(ContentSeeder::class);
        $h = $this->admin();
        $png = 'data:image/png;base64,'.base64_encode(UploadedFile::fake()->image('x.png', 10, 10)->getContent());
        $m = $this->putJson('/api/admin/media/img1', ['name' => 'x.png', 'src' => $png, 'alt' => ['ar' => '', 'en' => ''], 'enabled' => true], $h)->assertOk()->json('data');
        $this->assertStringContainsString('/media/', $m['src']);
        $this->assertStringNotContainsString('data:', $m['src']);
        $up = $this->post('/api/admin/media/upload', ['file' => UploadedFile::fake()->image('y.jpg', 20, 20)], $h + ['Accept' => 'application/json'])->assertCreated()->json('data');
        $path = DB::table('media')->where('id', $up['id'])->value('path');
        Storage::disk('uploads')->assertExists($path);
        $proc = $this->getJson('/api/admin/procedures', $h)->json('data.0');
        $this->putJson('/api/admin/procedures/'.$proc['id'], ['image' => $up['id']], $h)->assertOk();
        $this->deleteJson('/api/admin/media/'.$up['id'], [], $h)->assertNoContent();
        Storage::disk('uploads')->assertMissing($path);
        $this->assertNull(DB::table('procedures')->where('id', $proc['id'])->value('image_id'));
    }

    public function test_booking_form_creates_an_encrypted_lead(): void
    {
        $this->postJson('/api/inquiries', ['name' => 'منى', 'phone' => '+20 100 000 0000', 'childAge' => '3 سنين', 'branch' => 'tagamoa', 'procedure' => 'circumcision', 'preferredDay' => 'الأحد'])->assertCreated();
        $this->postJson('/api/inquiries', ['name' => 'x', 'phone' => 'abc', 'branch' => 'g', 'procedure' => 'p'])->assertUnprocessable();
        $q = Inquiry::first();
        $this->assertSame('3 سنين', $q->child_age);
        $this->assertSame('الأحد', $q->preferred_day);
        $this->assertStringNotContainsString('منى', DB::table('inquiries')->value('name'));

        $h = $this->admin();
        $this->getJson('/api/admin/dashboard', $h)->assertOk()->assertJsonPath('data.inquiries.0.name', 'منى');
        $this->postJson("/api/admin/inquiries/{$q->id}/convert", ['date' => '2026-12-20', 'patientId' => 'p1', 'appointmentId' => 'a1'], $h)->assertOk();
        $this->assertSame('booked', $q->fresh()->stage);
        $this->assertSame('منى', Patient::find('p1')->guardian);
        $this->putJson('/api/admin/appointments/a1', ['status' => 'confirmed'], $h)->assertOk()->assertJsonPath('data.status', 'confirmed');
        $this->postJson('/api/admin/review-requests', ['id' => 'r1', 'patientId' => 'p1', 'branch' => 'tagamoa', 'status' => 'sent'], $h)->assertCreated();
        $this->deleteJson('/api/admin/patients/p1', [], $h)->assertNoContent();
        $this->assertDatabaseMissing('appointments', ['id' => 'a1']);
        $this->assertDatabaseMissing('review_requests', ['id' => 'r1']);
        $this->putJson('/api/admin/dashboard/settings', ['goalSurgeries' => 30], $h)->assertOk()->assertJsonPath('data.goalSurgeries', 30);
    }

    public function test_whole_content_replace_and_sitemap(): void
    {
        $doc = json_decode(file_get_contents(database_path('seeders/data/content.json')), true);
        $h = $this->admin();
        $this->getJson('/api/admin/content', $h)->assertOk()->assertJsonPath('content', null);
        $this->putJson('/api/admin/content', ['content' => $doc], $h)->assertOk();
        array_pop($doc['surgeries']);
        $this->putJson('/api/admin/content', ['content' => $doc], $h)->assertOk()->assertJsonCount(15, 'content.surgeries');
        $this->get('/sitemap.xml')->assertOk()->assertSee('/procedures/circumcision');
    }

    public function test_signed_out_api_calls_get_401_without_a_json_header(): void
    {
        $this->get('/api/admin/inquiries')->assertUnauthorized();
    }

    public function test_youtube_sync_sends_the_site_address(): void
    {
        config(['app.url' => 'https://clinic.test', 'services.youtube.key' => 'k']);
        Http::fake(['*' => Http::response(['items' => []])]);
        rescue(fn () => Sync::youtube(), report: false);
        Http::assertSent(fn ($r) => $r->hasHeader('Referer', 'https://clinic.test/'));
    }

    public function test_login(): void
    {
        User::create(['name' => 'Staff', 'email' => 'staff@example.com', 'password' => 'long-password-1']);
        $this->postJson('/api/login', ['email' => 'staff@example.com', 'password' => 'nope'])->assertUnprocessable();
        $t = $this->postJson('/api/login', ['email' => 'staff@example.com', 'password' => 'long-password-1'])->assertOk()->json('token');
        $this->getJson('/api/admin/me', ['Authorization' => "Bearer $t"])->assertOk()->assertJsonPath('email', 'staff@example.com');
    }
}
