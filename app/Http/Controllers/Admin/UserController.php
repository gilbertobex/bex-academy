<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Hash;
use Spatie\Permission\Models\Role;
use Illuminate\Validation\Rules;

class UserController extends Controller
{
    public function index(Request $request)
    {
        $users = User::with(['roles', 'company'])->latest()->get();
        $roles = Role::all();
        $companies = \App\Models\Company::where('status', 'ACTIVE')->get();

        return Inertia::render('Admin/Users/Index', [
            'users' => $users,
            'roles' => $roles,
            'companies' => $companies
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => ['required', Rules\Password::defaults()],
            'role' => 'required|exists:roles,name',
            'user_type' => 'required|in:INTERNAL,EXTERNAL',
            'company_id' => 'nullable|exists:companies,id',
            'status' => 'boolean'
        ]);

        if ($validated['user_type'] === 'EXTERNAL' && empty($validated['company_id'])) {
            return redirect()->back()->withErrors(['company_id' => 'La empresa es obligatoria para usuarios externos.'])->withInput();
        }

        $user = User::create([
            'name' => $validated['name'],
            'last_name' => $validated['last_name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'type' => $validated['user_type'],
            'company_id' => $validated['user_type'] === 'EXTERNAL' ? $validated['company_id'] : null,
            'status' => $validated['status'] ?? true,
        ]);

        $user->assignRole($validated['role']);

        return redirect()->back()->with('success', 'Usuario creado exitosamente.');
    }

    public function update(Request $request, User $user)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email,'.$user->id,
            'role' => 'required|exists:roles,name',
            'user_type' => 'required|in:INTERNAL,EXTERNAL',
            'company_id' => 'nullable|exists:companies,id',
            'status' => 'boolean'
        ]);

        if ($validated['user_type'] === 'EXTERNAL' && empty($validated['company_id'])) {
            return redirect()->back()->withErrors(['company_id' => 'La empresa es obligatoria para usuarios externos.'])->withInput();
        }

        $user->update([
            'name' => $validated['name'],
            'last_name' => $validated['last_name'],
            'email' => $validated['email'],
            'type' => $validated['user_type'],
            'company_id' => $validated['user_type'] === 'EXTERNAL' ? $validated['company_id'] : null,
            'status' => $validated['status'] ?? false,
        ]);

        $user->syncRoles([$validated['role']]);

        if ($request->filled('password')) {
            $request->validate(['password' => ['required', Rules\Password::defaults()]]);
            $user->update(['password' => Hash::make($request->password)]);
        }

        return redirect()->back()->with('success', 'Usuario actualizado exitosamente.');
    }

    public function destroy(User $user)
    {
        if ($user->id === request()->user()->id) {
            return redirect()->back()->withErrors(['error' => 'No puedes eliminar tu propio usuario.']);
        }
        $user->delete();
        return redirect()->back()->with('success', 'Usuario eliminado.');
    }

    public function exhaustedQuizzes(User $user)
    {
        // Find quizzes where the user has >= 3 attempts and no passed attempts
        $attempts = \App\Models\QuizAttempt::where('user_id', $user->id)->get();
        
        $exhaustedQuizzes = [];
        
        // Group by quiz_id
        $grouped = $attempts->groupBy('quiz_id');
        foreach ($grouped as $quizId => $quizAttempts) {
            $hasPassed = $quizAttempts->where('passed', true)->count() > 0;
            $failedCount = $quizAttempts->where('passed', false)->count();
            
            if (!$hasPassed && $failedCount >= 3) {
                $quiz = \App\Models\Quiz::find($quizId);
                if ($quiz) {
                    $exhaustedQuizzes[] = [
                        'id' => $quiz->id,
                        'title' => $quiz->title,
                        'failed_attempts' => $failedCount,
                        'last_attempt' => $quizAttempts->max('created_at'),
                    ];
                }
            }
        }

        return response()->json($exhaustedQuizzes);
    }

    public function resetQuizAttempts(User $user, $quizId)
    {
        \App\Models\QuizAttempt::where('user_id', $user->id)
            ->where('quiz_id', $quizId)
            ->delete();

        return redirect()->back()->with('success', 'Los intentos del examen han sido reiniciados. El usuario puede intentar nuevamente.');
    }
}
