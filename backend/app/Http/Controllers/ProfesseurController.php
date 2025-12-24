<?php

namespace App\Http\Controllers;

use App\Models\Professeur;
use Illuminate\Http\Request;

class ProfesseurController extends Controller
{
    public function index()
    {
        $professeurs = Professeur::all();
        return view('professeurs.index', compact('professeurs'));
    }

    public function store(Request $request)
    {
        Professeur::create($request->all());
        return redirect('/professeurs');
    }

    public function edit($id)
    {
        $professeur = Professeur::find($id);
        return view('professeurs.edit', compact('professeur'));
    }

    public function update(Request $request, $id)
    {
        $professeur = Professeur::find($id);
        $professeur->update($request->all());
        return redirect('/professeurs');
    }

    public function destroy($id)
    {
        Professeur::find($id)->delete();
        return redirect('/professeurs');
    }
}

