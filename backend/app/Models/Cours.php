<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\Professeur;

class Cours extends Model
{
    use HasFactory;

    protected $fillable = ['titre', 'description', 'professeur_id'];

    public function professeur()
    {
        return $this->belongsTo(Professeur::class);
    }
}
