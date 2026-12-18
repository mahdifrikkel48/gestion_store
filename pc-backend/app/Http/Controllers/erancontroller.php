<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\ecran;
class erancontroller extends Controller
{
    public function AddEcran(Request $request)
    {
        $validate=$request->validate([
            'resolution'=>"required|string",
            'taille'=>"required|string",
            'type'=>"required|string",
            'marque'=>"required|string",
            'model'=>"required|string",
            'prix'=>"required|string",
             "image"=>"required|image|max:3000",
        ]);
        $validate['image'] = $request->file('image')
        ->store('ecrans', 'public');
        $pc=ecran::create($validate);
        return response()->json([
            "message"=>"ecran ajouter avec succes",
            "data"=>$pc
        ]);
        
        
    }
    public function Afficher(){
        return response()->json(ecran::all());
    }
}
