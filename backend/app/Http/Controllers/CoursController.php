<?php

namespace App\Http\Controllers;

use App\Models\Cours;
use App\Models\Professeur;
use Illuminate\Http\Request;

class CoursController extends Controller
{
    public function index()
    {
        $cours = Cours::with('professeur')->get();
        $professeurs = Professeur::all();
        return view('cours.index', compact('cours', 'professeurs'));
    }

    public function store(Request $request)
    {
        Cours::create($request->all());
        return redirect('/cours');
    }

    public function destroy($id)
    {
        Cours::find($id)->delete();
        return redirect('/cours');
    }
}
