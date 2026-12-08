<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\clavier;
class ClavierController extends Controller
{
    public function clavier(Request $request){
        $validat=$request->validate([
            "taille"=>"required |string",
            "switch"=>"required|string",
            "titre"=>"required |string",
            "rgb"=>"required |string",
            "type"=>"required |string",
            "prix"=>"required|string",
            "connection"=>"required|string"
        ]);
        $clavier=clavier::create($validat);
        return response()->json([
            "message"=>"CLAVIER AJOUTER AVEC SUCCES",
            "data"=>$clavier
        ]);

    }
}
