<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use Inertia\Inertia;

class EnsureCompanyHasLicense
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next, string $module): Response
    {
        $user = auth()->user();

        if (!$user) {
            return redirect()->route('login');
        }

        // INTERNAL profiles bypass license checks
        if ($user->type === 'INTERNAL') {
            return $next($request);
        }

        $company = $user->company;

        if (!$company) {
            return Inertia::render('NoLicense', ['module' => $module, 'message' => 'No perteneces a ninguna compañía.'])->toResponse($request);
        }

        // Check if the company has an active license for the specified module
        // We will query the licenses table
        $hasLicense = $company->licenses()
            ->where('status', 'ACTIVE')
            ->where(function ($query) use ($module) {
                // If it's FULL_ACCESS, they have access to everything
                $query->where('type', 'FULL_ACCESS')
                      ->orWhere('type', strtoupper($module))
                      ->orWhere('type', 'FREE'); // Permitir también licencias FREE temporalmente si se desea acceso general
            })
            ->whereDate('start_date', '<=', now())
            ->whereDate('end_date', '>=', now())
            ->exists();

        if (!$hasLicense) {
            return Inertia::render('NoLicense', [
                'module' => $module,
                'message' => 'Tu compañía no tiene una licencia activa para este módulo.'
            ])->toResponse($request);
        }

        return $next($request);
    }
}
