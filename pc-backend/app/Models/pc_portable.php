<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class pc_portable extends Model
{
    protected $table="pcportabl";
    protected $fillable=([
        'nom' , 
        "cpu" ,
        "gpu" , 
        "ram" ,
        "ssd", 
        "ecran", 
        "discription",
        "prix", 
        "batries",
        "image"
    ]);
}
