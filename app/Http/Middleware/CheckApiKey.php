<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckApiKey
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $token = $request->bearerToken();

        if (!$token) {
            return response()->json(['message' => 'Unauthenticated. Missing API Key.'], 401);
        }

        $apiKey = \App\Models\ApiKey::where('key', $token)->first();

        if (!$apiKey || !$apiKey->is_active) {
            return response()->json(['message' => 'Unauthenticated. Invalid or inactive API Key.'], 401);
        }

        $apiKey->update(['last_used_at' => now()]);

        return $next($request);
    }
}
