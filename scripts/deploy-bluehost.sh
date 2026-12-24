#!/usr/bin/env bash
# Builds and deploys the site on the Bluehost server itself. Run it in cPanel → Terminal:
#   curl -fsSL https://raw.githubusercontent.com/MAZCODEX-FDT/DrKhaledSalah/main/scripts/deploy-bluehost.sh | bash
# The first run also creates the database and .env (secrets are generated here and never printed) and loads the seed content.
# Later runs update the code only: .env, public/uploads/ and everything in the database stay.
# Another branch: ... | bash -s -- my-branch
set -euo pipefail

main() {
  local branch="${1:-main}" app="$HOME/drkhaledsalah" node_v=22.12.0 name pass host first=0
  host=https://drkhaledsalahclinic.com
  mkdir -p "$HOME/tmp"
  work=$(mktemp -d "$HOME/tmp/clinic-build.XXXXXX")
  trap 'rm -rf "$work"' EXIT

  echo "== Download ($branch)"
  git clone -q --depth 1 -b "$branch" https://github.com/MAZCODEX-FDT/DrKhaledSalah.git "$work/src"
  # Node is only needed for the build, so it goes away with the work folder
  curl -fsSL "https://nodejs.org/dist/v$node_v/node-v$node_v-linux-x64.tar.gz" | tar -xz -C "$work"
  curl -fsSL https://getcomposer.org/download/latest-stable/composer.phar -o "$work/composer.phar"
  export PATH="$work/node-v$node_v-linux-x64/bin:$PATH" npm_config_cache="$work/npm" COMPOSER_HOME="$work/composer"

  echo "== Build"
  cd "$work/src"
  # Bluehost allows 100 open files and 25 processes + threads per account, on a 20-core server: keep every tool small
  export UV_THREADPOOL_SIZE=2 RAYON_NUM_THREADS=2 TOKIO_WORKER_THREADS=2 NODE_OPTIONS=--v8-pool-size=1
  npm ci --no-audit --no-fund --loglevel=error --maxsockets=3
  SITE_URL="$host" node scripts/build-server.mjs
  cd backend
  php "$work/composer.phar" install --no-dev --prefer-dist --optimize-autoloader --no-interaction -q
  rm -rf tests .env

  echo "== Copy to $app"
  mkdir -p "$app"
  rm -rf "$app/public/assets" "$app/vendor"
  tar -cf - . | tar -xf - -C "$app"
  cd "$app"
  mkdir -p public/uploads storage/logs storage/framework/{sessions,views,cache/data}

  if [ ! -f .env ]; then
    echo "== First setup: database and settings"
    first=1
    name="${USER}_drkhaled"
    pass=$(openssl rand -hex 20)
    uapi --output=json Mysql create_database name="$name" | grep -q '"status":1' || { echo "Could not create database $name"; exit 1; }
    uapi --output=json Mysql create_user name="$name" password="$pass" | grep -q '"status":1' || { echo "Could not create database user $name"; exit 1; }
    uapi --output=json Mysql set_privileges_on_database user="$name" database="$name" privileges='ALL PRIVILEGES' | grep -q '"status":1' || { echo "Could not grant access"; exit 1; }
    (umask 077; sed -e "s#^APP_URL=.*#APP_URL=$host#" -e "s#^LOG_LEVEL=.*#LOG_LEVEL=warning#" \
      -e "s#^DB_DATABASE=.*#DB_DATABASE=$name#" -e "s#^DB_USERNAME=.*#DB_USERNAME=$name#" -e "s#^DB_PASSWORD=.*#DB_PASSWORD=$pass#" .env.example > .env)
    php artisan key:generate --force
  fi

  echo "== Database"
  php artisan config:clear -q
  php artisan migrate --force
  [ "$first" = 0 ] || php artisan db:seed --force
  php artisan config:cache
  php artisan route:cache
  echo "== Done"
}

main "$@"
