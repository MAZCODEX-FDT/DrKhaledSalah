<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

/** Creates the first dashboard account from ADMIN_EMAIL and ADMIN_PASSWORD in .env (remove the password from .env afterwards). */
class AdminSeeder extends Seeder
{
    public function run(): void
    {
        $email = env('ADMIN_EMAIL');
        $password = env('ADMIN_PASSWORD');
        if (! $email || ! $password) {
            $this->command?->warn('No ADMIN_EMAIL / ADMIN_PASSWORD in .env: create a dashboard account with "php artisan clinic:admin you@example.com".');

            return;
        }
        if (strlen($password) < 10) {
            $this->command?->error('ADMIN_PASSWORD must be at least 10 characters.');

            return;
        }
        User::updateOrCreate(['email' => $email], ['name' => env('ADMIN_NAME', 'Admin'), 'password' => $password]);
        $this->command?->info("Dashboard account {$email} is ready.");
    }
}
