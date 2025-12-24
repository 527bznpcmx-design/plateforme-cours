<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Professeur;
use Illuminate\Http\Request;

class ProfesseurApiController extends Controller
{
    public function index()
    {
        return response()->json(Professeur::all());
    }

    public function store(Request $request)
    {
        $prof = Professeur::create($request->all());
        return response()->json($prof);
    }
}
