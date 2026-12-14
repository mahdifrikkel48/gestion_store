<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class seris extends Model
{
    protected $table="souris";
    protected $fillable=[
        "name",
        "discription",
        "prix",
        "image"
    ];
}
