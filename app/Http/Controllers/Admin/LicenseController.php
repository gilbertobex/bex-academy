<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\License;
use App\Models\Company;
use Illuminate\Support\Facades\DB;

class LicenseController extends Controller
{
    public function store(Request $request, Company $company)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'type' => 'required|string|in:FREE,TRIAL,COMMERCIAL,CORPORATE',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'status' => 'required|string|in:SCHEDULED,ACTIVE,EXPIRING,EXPIRED,SUSPENDED,CANCELLED',
            'observations' => 'nullable|string',
            'course_ids' => 'array',
            'course_ids.*' => 'exists:courses,id',
            'learning_path_ids' => 'array',
            'learning_path_ids.*' => 'exists:learning_paths,id',
        ]);

        if (in_array($validated['status'], ['ACTIVE', 'SCHEDULED'])) {
            $hasOverlap = $company->licenses()
                ->whereIn('status', ['ACTIVE', 'SCHEDULED'])
                ->where(function ($query) use ($validated) {
                    $query->whereBetween('start_date', [$validated['start_date'], $validated['end_date']])
                          ->orWhereBetween('end_date', [$validated['start_date'], $validated['end_date']])
                          ->orWhere(function ($q) use ($validated) {
                              $q->where('start_date', '<=', $validated['start_date'])
                                ->where('end_date', '>=', $validated['end_date']);
                          });
                })
                ->exists();

            if ($hasOverlap) {
                return redirect()->back()->withErrors([
                    'start_date' => 'La empresa ya cuenta con una licencia activa o programada en este rango de fechas. Si deseas cambiarla, edita o revoca la licencia existente en lugar de crear una nueva.'
                ])->withInput();
            }
        }

        DB::transaction(function () use ($validated, $company) {
            $license = $company->licenses()->create([
                'name' => $validated['name'],
                'type' => $validated['type'],
                'start_date' => $validated['start_date'],
                'end_date' => $validated['end_date'],
                'status' => $validated['status'],
                'observations' => $validated['observations'] ?? null,
                'created_by' => auth()->id(),
            ]);

            if (!empty($validated['course_ids'])) {
                $license->courses()->sync($validated['course_ids']);
            }

            if (!empty($validated['learning_path_ids'])) {
                $license->learningPaths()->sync($validated['learning_path_ids']);
            }
        });

        return redirect()->back()->with('success', 'Licencia otorgada correctamente.');
    }

    public function update(Request $request, License $license)
    {
        $validated = $request->validate([
            'status' => 'required|string|in:SCHEDULED,ACTIVE,EXPIRING,EXPIRED,SUSPENDED,CANCELLED',
            'observations' => 'nullable|string',
        ]);

        $validated['updated_by'] = auth()->id();
        $license->update($validated);

        return redirect()->back()->with('success', 'Licencia actualizada correctamente.');
    }

    public function destroy(License $license)
    {
        $license->delete();
        return redirect()->back()->with('success', 'Licencia eliminada correctamente.');
    }
}
