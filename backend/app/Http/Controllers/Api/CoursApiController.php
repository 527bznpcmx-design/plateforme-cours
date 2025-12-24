<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Cours;
use Illuminate\Http\Request;

class CoursApiController extends Controller
{
    public function index()
    {
        return response()->json(
            Cours::with('professeur')->get()
        );
    }

    public function store(Request $request)
    {
        $cours = Cours::create($request->all());
        return response()->json($cours);
    }
}
