<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\seris;

class SourisController extends Controller
{
    public function souris(Request $request){
        $validate=$request->validate([
            "name"=>"required|string",
            "discription"=>"required|string",
            "image"=>"required|image|max:3000",
            "prix"=>"required|string",

        ]);
       $validate['image'] = $request->file('image')
        ->store('souris', 'public');
        $souris=seris::create($validate);
        return response()->json([
            "message"=>"souris ajouter avec succese",
            "data"=>$souris
        ]);      
        
    }
    public function souri(){
        return response()->json(seris::all());
    }
}
