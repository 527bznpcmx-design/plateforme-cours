<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\ProfesseurApiController;
use App\Http\Controllers\Api\CoursApiController;

Route::get('/professeurs', [ProfesseurApiController::class, 'index']);
Route::post('/professeurs', [ProfesseurApiController::class, 'store']);

Route::get('/cours', [CoursApiController::class, 'index']);
Route::post('/cours', [CoursApiController::class, 'store']);
Route::get('/ping', function () {
    return response()->json(['ok' => true]);
});
