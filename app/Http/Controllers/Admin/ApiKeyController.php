<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use App\Models\ApiKey;
use Illuminate\Support\Str;

class ApiKeyController extends Controller
{
    public function index()
    {
        $apiKeys = ApiKey::orderBy('created_at', 'desc')->get();
        return inertia('Admin/Api/Index', [
            'apiKeys' => $apiKeys
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
        ]);

        // Generate a random secure token
        $token = Str::random(64);

        ApiKey::create([
            'name' => $validated['name'],
            'key' => $token,
            'is_active' => true,
        ]);

        return redirect()->back()
            ->with('success', 'API Key generada con éxito.')
            ->with('new_api_key', $token);
    }

    public function destroy(ApiKey $apiKey)
    {
        $apiKey->delete();
        return redirect()->back()->with('success', 'API Key eliminada.');
    }
}
