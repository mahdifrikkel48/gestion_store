<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\accesiore;

class AccesioreController extends Controller
{
    public function accesiore(Request $request){
        $validat=$request->validate([
            "name"=>"required",
            "description"=>"required",
            "prix"=>"required",
             "image"=>"required|image|max:3000"
        ]);
        $validat['image'] = $request->file('image')
        ->store('accesiore', 'public');
        $accesiore=accesiore::create($validat);
        return response()->json([
            "message"=>"accesior ajoute avec succsece",
            "data"=>$accesiore
        ]);
    }
    public function zbi(){
        return response()->json(accesiore::all());
    }
}
