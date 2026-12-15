<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\WikiBexApiController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::prefix('v1')->middleware('check_api_key')->group(function () {
    Route::get('/wikibex/publications', [WikiBexApiController::class, 'index']);
    Route::get('/wikibex/publications/{code}', [WikiBexApiController::class, 'show']);
});
