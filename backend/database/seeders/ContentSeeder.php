<?php

namespace Database\Seeders;

use App\Support\Content;
use Illuminate\Database\Seeder;

/**
 * Fills the website tables with the site's current built-in content: 16 procedures with their questions,
 * FAQs by category, both branches, the doctor, numbers, socials, YouTube videos, the "Before your visit" guide,
 * the "After circumcision" care sheet,
 * the articles (scheduled ones stay hidden until their day) and the image library.
 *
 * The data comes from data/content.json, exported from the React app by `node scripts/export-seed.mjs`.
 * It never overwrites content the clinic already edited: it only runs on an empty database,
 * unless you pass SEED_CONTENT_FORCE=1.
 */
class ContentSeeder extends Seeder
{
    public function run(): void
    {
        if (Content::exists() && ! env('SEED_CONTENT_FORCE')) {
            $this->command?->info('Website content already in the database: left as it is.');

            return;
        }
        $doc = json_decode(file_get_contents(__DIR__.'/data/content.json'), true, flags: JSON_THROW_ON_ERROR);
        Content::replace($doc);
        $this->command?->info('Website content loaded: '.count($doc['surgeries']).' procedures, '.count($doc['articles']).' articles, '.count($doc['videos']).' videos.');
    }
}
