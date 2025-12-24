<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\Cours;

class Professeur extends Model
{
    use HasFactory;

    protected $fillable = ['nom', 'email'];

    public function cours()
    {
        return $this->hasMany(Cours::class);
    }
}
