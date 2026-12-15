<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Company;
use App\Models\Course;
use App\Models\LearningPath;
use Inertia\Inertia;

class CompanyController extends Controller
{
    public function index()
    {
        $companies = Company::withCount(['users', 'licenses' => function ($query) {
            $query->where('status', 'ACTIVE');
        }])->get();

        return Inertia::render('Admin/Companies/Index', [
            'companies' => $companies
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'tax_id' => 'nullable|string|max:255',
            'internal_code' => 'nullable|string|max:255|unique:companies,internal_code',
            'status' => 'required|string|in:ACTIVE,INACTIVE',
            'contact_email' => 'nullable|email|max:255',
            'contact_phone' => 'nullable|string|max:255',
        ]);

        Company::create($validated);

        return redirect()->back()->with('success', 'Empresa registrada correctamente.');
    }

    public function update(Request $request, Company $company)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'tax_id' => 'nullable|string|max:255',
            'internal_code' => 'nullable|string|max:255|unique:companies,internal_code,' . $company->id,
            'status' => 'required|string|in:ACTIVE,INACTIVE',
            'contact_email' => 'nullable|email|max:255',
            'contact_phone' => 'nullable|string|max:255',
        ]);

        $company->update($validated);

        return redirect()->back()->with('success', 'Empresa actualizada correctamente.');
    }

    public function show(Company $company)
    {
        $company->load(['users.roles', 'licenses' => function ($query) {
            $query->orderBy('created_at', 'desc')->with(['courses', 'learningPaths']);
        }]);

        // Map users to append gamification rank
        $company->users->transform(function ($user) {
            $gamification = \App\Services\GamificationService::calculateFor($user);
            $user->rank_name = $gamification['rank']['name'] ?? 'Sin Rango';
            $user->points = $gamification['points'] ?? 0;
            return $user;
        });

        $courses = Course::all();
        $learningPaths = LearningPath::all();
        $roles = \Spatie\Permission\Models\Role::all();

        return Inertia::render('Admin/Companies/Show', [
            'company' => $company,
            'courses' => $courses,
            'learningPaths' => $learningPaths,
            'roles' => $roles
        ]);
    }

    public function destroy(Company $company)
    {
        $company->delete();
        return redirect()->route('admin.companies.index')->with('success', 'Empresa eliminada correctamente.');
    }
}
