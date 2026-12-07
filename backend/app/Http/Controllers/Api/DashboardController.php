<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Appointment;
use App\Models\Inquiry;
use App\Models\Patient;
use App\Models\ReviewRequest;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

/**
 * Patients, appointments, leads (inquiries) and review requests. Only signed-in staff can read or change them.
 * Names, phone numbers and notes are encrypted in MySQL.
 */
class DashboardController extends Controller
{
    public const SETTINGS = ['goalSurgeries' => 25, 'goalReviews' => 40, 'adBudget' => 0, 'replyMinutes' => 15];

    private const MODELS = [
        'patients' => Patient::class,
        'appointments' => Appointment::class,
        'inquiries' => Inquiry::class,
        'review-requests' => ReviewRequest::class,
    ];

    /** Everything the dashboard screens need, in one request. */
    public function show()
    {
        return ['data' => [
            'patients' => Patient::orderByDesc('created_on')->orderByDesc('created_at')->get()->map->toApi(),
            'appointments' => Appointment::orderBy('date')->orderBy('time')->get()->map->toApi(),
            'inquiries' => Inquiry::orderByDesc('created_on')->orderByDesc('created_at')->get()->map->toApi(),
            'reviews' => ReviewRequest::orderByDesc('sent_at')->orderByDesc('created_at')->get()->map->toApi(),
            'settings' => Setting::get('dashboard', self::SETTINGS),
        ]];
    }

    public function index(string $type)
    {
        return ['data' => $this->model($type)::all()->map->toApi()];
    }

    public function store(Request $r, string $type)
    {
        return response()->json(['data' => $this->save($r, $type, null)], 201);
    }

    public function update(Request $r, string $id)
    {
        $type = $r->route('type');
        return ['data' => $this->save($r, $type, $id)];
    }

    public function destroy(string $id)
    {
        $type = request()->route('type');
        $this->model($type)::whereKey($id)->delete(); // a patient's appointments and review requests go with them

        return response()->noContent();
    }

    public function settings(Request $r)
    {
        $d = $r->validate(['goalSurgeries' => 'integer|min:0', 'goalReviews' => 'integer|min:0', 'adBudget' => 'numeric|min:0', 'replyMinutes' => 'integer|min:0']);

        return ['data' => Setting::put('dashboard', [...Setting::get('dashboard', self::SETTINGS), ...$d])];
    }

    /** Turns a lead into a patient and a consultation, and marks the lead "booked". */
    public function convert(Request $r, string $id)
    {
        $d = $r->validate(['date' => 'required|date_format:Y-m-d', 'time' => 'nullable|string|max:5', 'patientId' => 'nullable|string|max:40', 'appointmentId' => 'nullable|string|max:40']);
        $q = Inquiry::findOrFail($id);

        return DB::transaction(function () use ($q, $d) {
            $p = Patient::create([
                'id' => $d['patientId'] ?? Str::lower(Str::random(8)), 'child_name' => '—', 'guardian' => $q->name, 'phone' => $q->phone,
                'gender' => 'male', 'branch' => $q->branch, 'procedure' => $q->procedure, 'notes' => trim(($q->child_age ? "السن: {$q->child_age}\n" : '').($q->message ?? '')),
                'created_on' => now('Africa/Cairo')->toDateString(),
            ]);
            $a = Appointment::create([
                'id' => $d['appointmentId'] ?? Str::lower(Str::random(8)), 'patient_id' => $p->id, 'branch' => $q->branch, 'type' => $q->procedure,
                'kind' => 'consultation', 'date' => $d['date'], 'time' => $d['time'] ?? '', 'status' => 'scheduled', 'notes' => '',
            ]);
            $q->update(['stage' => 'booked', 'last_contact' => now('Africa/Cairo')->toDateString()]);

            return ['patient' => $p->toApi(), 'appointment' => $a->toApi(), 'inquiry' => $q->toApi()];
        });
    }

    /** Public: the website's booking form. Lands in Dashboard → Inquiries as "new". */
    public function lead(Request $r)
    {
        if ($r->filled('website')) { // honeypot field, hidden from people
            return response()->json(['ok' => true], 201);
        }
        $d = $r->validate([
            'name' => 'required|string|max:80',
            'phone' => ['required', 'string', 'max:30', 'regex:/^[+\d\s()-]{7,}$/'],
            'childAge' => 'nullable|string|max:40',
            'branch' => 'required|string|max:40',
            'procedure' => 'required|string|max:120',
            'preferredDay' => 'nullable|string|max:40',
            'message' => 'nullable|string|max:1000',
        ]);
        $today = now('Africa/Cairo')->toDateString();
        Inquiry::create([
            'id' => Str::lower(Str::random(8)), 'name' => strip_tags($d['name']), 'phone' => $d['phone'],
            'child_age' => strip_tags($d['childAge'] ?? ''), 'branch' => $d['branch'], 'procedure' => $d['procedure'],
            'preferred_day' => strip_tags($d['preferredDay'] ?? ''), 'source' => 'website', 'stage' => 'new',
            'message' => strip_tags($d['message'] ?? ''), 'created_on' => $today, 'last_contact' => $today, 'received_at' => now(),
        ]);

        return response()->json(['ok' => true], 201);
    }

    // ---------- helpers ----------

    private function model(string $type): string
    {
        return self::MODELS[$type] ?? abort(404);
    }

    private function rules(string $type, bool $creating): array
    {
        $req = $creating ? 'required' : 'sometimes';
        $date = 'nullable|date_format:Y-m-d';

        return match ($type) {
            'patients' => ['childName' => "$req|string|max:120", 'guardian' => "$req|string|max:120", 'phone' => "$req|string|max:40",
                'birthDate' => $date, 'gender' => ['sometimes', Rule::in(['male', 'female'])], 'branch' => "$req|string|max:40",
                'procedure' => "$req|string|max:120", 'notes' => 'nullable|string|max:5000', 'createdAt' => $date],
            'appointments' => ['patientId' => "$req|string|exists:patients,id", 'branch' => "$req|string|max:40", 'type' => "$req|string|max:120",
                'kind' => ['sometimes', Rule::in(['consultation', 'surgery', 'follow-up'])], 'date' => "$req|date_format:Y-m-d", 'time' => 'nullable|string|max:5',
                'status' => ['sometimes', Rule::in(['scheduled', 'confirmed', 'arrived', 'completed', 'cancelled', 'no-show'])], 'notes' => 'nullable|string|max:5000'],
            'inquiries' => ['name' => "$req|string|max:120", 'phone' => "$req|string|max:40", 'childAge' => 'nullable|string|max:40',
                'branch' => "$req|string|max:40", 'procedure' => "$req|string|max:120", 'preferredDay' => 'nullable|string|max:40',
                'source' => ['sometimes', Rule::in(['website', 'whatsapp', 'facebook', 'instagram', 'google', 'youtube', 'referral', 'phone', 'tiktok'])],
                'stage' => ['sometimes', Rule::in(['new', 'replied', 'follow-24', 'follow-72', 'booked', 'lost'])], 'message' => 'nullable|string|max:5000',
                'createdAt' => $date, 'lastContact' => $date],
            'review-requests' => ['patientId' => "$req|string|exists:patients,id", 'branch' => "$req|string|max:40", 'sentAt' => $date,
                'status' => ['sometimes', Rule::in(['pending', 'sent', 'reviewed'])], 'rating' => 'nullable|integer|min:1|max:5'],
        };
    }

    private function save(Request $r, string $type, ?string $id): array
    {
        $model = $this->model($type);
        $row = $id ? $model::find($id) : null;
        $creating = ! $row;
        foreach (['birthDate', 'sentAt', 'createdAt', 'lastContact', 'rating'] as $k) {
            if ($r->input($k) === '') {
                $r->merge([$k => null]);
            }
        }
        $data = $r->validate(['id' => 'nullable|string|max:40', ...$this->rules($type, $creating)]);
        $row ??= new $model(['id' => $id ?? ($data['id'] ?? null) ?: Str::lower(Str::random(8))]);
        $attrs = $model::attributesFromApi($data);
        $today = now('Africa/Cairo')->toDateString();
        if ($creating) {
            $attrs += match ($type) {
                'patients' => ['created_on' => $today],
                'inquiries' => ['created_on' => $today, 'last_contact' => $today, 'stage' => 'new'],
                'review-requests' => ['sent_at' => $today],
                default => [],
            };
        }
        foreach (['notes', 'message', 'time', 'child_age', 'preferred_day'] as $nullable) {
            if (array_key_exists($nullable, $attrs) && $attrs[$nullable] === null) {
                $attrs[$nullable] = '';
            }
        }
        $row->fill($attrs)->save();

        return $row->refresh()->toApi();
    }
}
