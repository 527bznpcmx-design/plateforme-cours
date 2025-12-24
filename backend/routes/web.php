<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProfesseurController;
use App\Http\Controllers\CoursController;

Route::get('/professeurs', [ProfesseurController::class, 'index']);
Route::post('/professeurs', [ProfesseurController::class, 'store']);
Route::get('/professeurs/{id}', [ProfesseurController::class, 'edit']);
Route::put('/professeurs/{id}', [ProfesseurController::class, 'update']);
Route::delete('/professeurs/{id}', [ProfesseurController::class, 'destroy']);

Route::get('/cours', [CoursController::class, 'index']);
Route::post('/cours', [CoursController::class, 'store']);
Route::delete('/cours/{id}', [CoursController::class, 'destroy']);
Route::get('/test-api', function () {
    return 'API OK';
});


Route::get('/api/professeurs', function () {
    return response()->json(\App\Models\Professeur::all());
});

Route::get('/api/cours', function () {
    return response()->json(
        \App\Models\Cours::with('professeur')->get()
    );
});
