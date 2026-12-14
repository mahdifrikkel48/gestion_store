<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class accesiore extends Model
{
    protected $table="accesiore";
    protected $fillable=([
        "name",
        "description",
        "prix",
        "image"

    ]);
}
