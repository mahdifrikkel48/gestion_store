<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ecran extends Model
{
    protected $table = 'ecran';
    protected $fillable = [
        'resolution',
        'taille',
        'type',
        'marque',
        'model',
        'prix',
        "image"
    ];
}
