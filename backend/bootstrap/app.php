<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        // The sign-in page is part of the React app: signed-out API calls get a 401, not a redirect
        $middleware->redirectGuestsTo(fn () => null);
        // The dashboard sends the site content as JSON exactly as typed: keep empty strings and spaces
        $middleware->convertEmptyStringsToNull(except: [fn (Request $r) => $r->is('api/admin/*')]);
        $middleware->trimStrings(except: [fn (Request $r) => $r->is('api/admin/*')]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api/*') || $request->expectsJson(),
        );
    })->create();
