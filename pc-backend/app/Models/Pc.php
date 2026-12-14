<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Pc extends Model
{
    protected $table="pc";
    protected $fillable=[
        'title',
        'prise',
        'discription',
        'cpu',
        'gpu',
        'ram',
        'rom',
        'psu',
        'cartemere',
        'biotier',
        "image"
    ];
}
