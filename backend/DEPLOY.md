# Putting the site on Bluehost (shared hosting)

The website and its dashboard run as one Laravel app with a MySQL database.
Bluehost shared hosting has no Node server, and none is needed: the React site is built ahead of time and Laravel serves it.

**Needs:** PHP 8.3 or newer (cPanel → MultiPHP Manager) and MySQL 5.7+ or MariaDB 10.3+ (every current Bluehost plan has both).

## The live site

- Address: https://drkhaledsalahclinic.com, on the Bluehost plan whose main site is mazmed.net. Other clients' sites are on the same plan: do not touch their folders or databases.
- App folder: `~/drkhaledsalah/`, document root `~/drkhaledsalah/public`.
- **To update it** after merging to `main`: cPanel → Terminal, then
  ```
  curl -fsSL https://raw.githubusercontent.com/MAZCODEX-FDT/DrKhaledSalah/main/scripts/deploy-bluehost.sh | bash
  ```
  It builds on the server and keeps `.env`, uploaded images and all dashboard content. The first run also created the database and `.env`.

The rest of this guide is the manual way (it uses the folder name `clinic/`).

## What you upload

`clinic-server.zip`: the Laravel backend with the built website inside, `vendor/` included.

- From GitHub: Actions → "Bluehost package" → latest run → Artifacts → `clinic-server`.
- Or locally, from the project root: `npm ci && npm run package:server`.

## First setup (once)

1. **Database.** cPanel → MySQL Databases: create a database and a user, then add the user to the database with **All privileges**. Bluehost adds your cPanel prefix to both names, for example `abcd_clinic`.
2. **Upload.** cPanel → File Manager: upload `clinic-server.zip` to your home folder (next to `public_html`, not inside it) and extract it. This gives `~/clinic/`.
3. **Point the domain at `clinic/public`.**
   - **Option A (recommended).** cPanel → Domains → manage the domain → set its document root to `clinic/public`.
   - **Option B.** If the main domain must stay on `public_html`: move `clinic/` into `public_html/clinic/`, then copy `clinic/deploy/public_html.htaccess` to `public_html/.htaccess`.
4. **Settings.** In `clinic/`, copy `.env.example` to `.env` and fill in:
   - `APP_URL`: the live address, for example `https://drkhaledsalahclinic.com`.
   - `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`: from step 1 (with the prefix).
   - `ADMIN_EMAIL`, `ADMIN_PASSWORD` (10+ characters), `ADMIN_NAME`: the first dashboard account. Delete the password line after step 5.
   - Optional: `YOUTUBE_API_KEY` and `GOOGLE_PLACES_API_KEY`. Keys set here never reach the browser. If empty, the keys typed in Dashboard → YouTube / Google reviews are used (stored encrypted).
5. **Finish in Terminal.** cPanel → Terminal (or SSH):
   ```
   cd ~/clinic
   php artisan key:generate
   php artisan migrate --force
   php artisan db:seed --force
   php artisan config:cache && php artisan route:cache
   ```
   - `migrate` creates the tables (list below).
   - `db:seed` loads the site's current content (16 procedures with their questions, FAQs by category, both branches, the doctor, numbers, socials, 79 YouTube videos, the visit guide, 46 articles, the image library) and creates the dashboard account from `ADMIN_EMAIL`. It never overwrites content that already exists, so running it again is safe.
   - More staff accounts, or a password reset: `php artisan clinic:admin name@example.com --name="Aya"`.
6. **Cron.** cPanel → Cron Jobs → every minute (`* * * * *`):
   ```
   cd ~/clinic && php artisan schedule:run >> /dev/null 2>&1
   ```
   This refreshes the Google rating and reviews every Monday at 4:00 AM Cairo time, and the YouTube videos every day at 4:30 AM (operations channel at 4:45 AM).
7. **HTTPS.** cPanel → SSL/TLS Status → run AutoSSL for the domain. `public/.htaccess` then sends every visit to `https://` and the bare domain (no `www`).
   - **Old site.** Point the old domain at the same folder, or add a 301 redirect (cPanel → Domains → Redirects). For old page paths, add one `RewriteRule` line each in the "Old site pages" block of `public/.htaccess`.
   - **Search Console.** Verify with a DNS TXT record (cPanel → Zone Editor), or build with `GSC_VERIFICATION=<code>` to add the HTML tag.
8. **Google keys.** In Google Cloud (project "Dr Khaled Salah Website"), add the real domain to the YouTube key's website restrictions. The Google reviews refresh uses the Places API, which only works once **billing is linked** to the project (Billing → Link a billing account); the monthly free credit covers a weekly refresh.

Open `https://<domain>/dashboard` and sign in. Every save in the dashboard goes live for all visitors at once.

## Updating the site later

1. Upload the new zip and extract it over `~/clinic/`. Your `.env` and the images uploaded from the dashboard (`public/uploads/`) are not in the zip, so they stay.
2. Run:
   ```
   cd ~/clinic && php artisan migrate --force && php artisan config:cache && php artisan route:cache
   ```

## The database

| Table | What's in it |
|---|---|
| `procedures`, `procedure_faqs` | Procedure pages and each page's questions |
| `faq_categories`, `faqs` | Parents' questions by category |
| `branches` | Settlement and Giza: address, hours, WhatsApp, map, photo |
| `settings` | The doctor (bio, story, timeline, photos), contact, YouTube and Google settings, analytics IDs, dashboard goals. The API keys typed in the dashboard are in the `secrets` row, encrypted |
| `stats`, `socials`, `guide_sections` | Home numbers, social links, "Before your visit" |
| `videos` | YouTube videos: `channel` = `main` (the doctor's explanations) or `surgical` (operations channel) |
| `articles` | Articles for parents. A date after today keeps an article scheduled until that day (Cairo time) |
| `media` | Image library. Uploaded files are in `public/uploads/media/` |
| `google_reviews` | The latest Google reviews, with the ones hidden in the dashboard |
| `inquiries` | Leads: name, mobile, child's age, procedure, branch, preferred day (no clock time), source, stage |
| `patients`, `appointments`, `review_requests` | The clinic dashboard |
| `users`, `personal_access_tokens` | Dashboard accounts and sign-ins (12 hours) |

Names, phone numbers, notes and messages of families are **encrypted** in MySQL with `APP_KEY`.

**Back up** the database (cPanel → Backup, or phpMyAdmin → Export) and `public/uploads/`.
**Keep `.env` safe.** If `APP_KEY` is lost or changed, the encrypted family data cannot be read.

## API

All responses are JSON. Bilingual text is `{"ar": "...", "en": "..."}`.

**Public (the website)**

| Method | Path | |
|---|---|---|
| GET | `/api/content` | Everything the site shows, in one request (API keys and hidden reviews removed) |
| GET | `/api/procedures`, `/api/procedures/{slug}` | Visible procedures with their questions |
| GET | `/api/articles`, `/api/articles/{slug}` | Published articles (scheduled ones appear on their day) |
| GET | `/api/faqs`, `/api/faq-categories`, `/api/branches`, `/api/stats`, `/api/socials`, `/api/videos`, `/api/surgical-videos`, `/api/guide` | Visible items, in the dashboard's order |
| POST | `/api/inquiries` | Booking form: `name`, `phone`, `childAge`, `branch`, `procedure`, `preferredDay`, `message`. 6 per minute per visitor |
| POST | `/api/login` | `email`, `password` → a 12-hour token. 5 tries per minute |

**Dashboard** (header `Authorization: Bearer <token>`)

| Method | Path | |
|---|---|---|
| GET | `/api/admin/content` | Everything, with the API keys typed in the dashboard |
| PUT | `/api/admin/content` | Replace all content at once (`{"content": {...}}`) |
| GET, POST | `/api/admin/{type}` | List, create. `{type}` = `procedures`, `faqs`, `faq-categories`, `branches`, `stats`, `socials`, `videos`, `surgical-videos`, `guide`, `articles`, `media` |
| PUT, DELETE | `/api/admin/{type}/{id}` | Create or update, delete. Deleting an image clears every slot that used it |
| PUT | `/api/admin/{type}/order` | `{"ids": [...]}` in the new order |
| POST | `/api/admin/media/upload` | Image file upload (`multipart/form-data`: `file`, `alt_ar`, `alt_en`), up to 8 MB |
| PUT | `/api/admin/settings/{key}` | `doctor`, `contact`, `youtube`, `surgical`, `google`, `tracking`: send only what changed |
| POST | `/api/admin/sync/youtube`, `/api/admin/sync/youtube-surgical`, `/api/admin/sync/google` | "Sync now" buttons |
| GET | `/api/admin/places?q=` | Find the clinic's Google listing |
| GET | `/api/admin/dashboard` | Patients, appointments, leads, review requests and goals in one request |
| GET, POST, PUT, DELETE | `/api/admin/{patients,appointments,inquiries,review-requests}[/{id}]` | Clinic records |
| POST | `/api/admin/inquiries/{id}/convert` | Lead → patient + consultation (`date`) |
| PUT | `/api/admin/dashboard/settings` | Monthly goals |
| PUT | `/api/admin/password` | `current`, `password`, `password_confirmation` |
| POST | `/api/admin/logout` | |

## For developers

```
cd backend
composer install
cp .env.example .env && php artisan key:generate   # set DB_* for a local MySQL/MariaDB
php artisan migrate --seed
php artisan test                                    # feature tests (SQLite in memory)
```

The seed content (`database/seeders/data/content.json`) is exported from the React app's built-in copy with `node scripts/export-seed.mjs` (project root). Run it again after changing `src/content/*`.
The GitHub Pages demo is built without the backend (`npm run build:demo`) and keeps its data in the browser.
