<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use App\Models\WikiPublication;
use Illuminate\Http\JsonResponse;

class WikiBexApiController extends Controller
{
    public function index(): JsonResponse
    {
        $publications = WikiPublication::with('author:id,name,last_name')
            ->where('status', 'PUBLISHED')
            ->where('visibility', 'PUBLIC')
            ->orderBy('updated_at', 'desc')
            ->paginate(20);

        return response()->json($publications);
    }

    public function show($code): JsonResponse
    {
        $publication = WikiPublication::with(['author:id,name,last_name', 'blocks' => function ($q) {
                $q->orderBy('order');
            }])
            ->where('code', $code)
            ->orWhere('id', $code)
            ->where('status', 'PUBLISHED')
            ->where('visibility', 'PUBLIC')
            ->first();

        if (!$publication) {
            return response()->json(['message' => 'Publication not found or not accessible'], 404);
        }

        return response()->json($publication);
    }
}
