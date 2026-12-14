<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class clavier extends Model
{
    protected $table="clavier";
    protected $fillable=([
        "type",
        "taille",
        "switch",
        "rgb",
        "connection",
        "titre",
        "prix",
        "image"
    ]);
}
