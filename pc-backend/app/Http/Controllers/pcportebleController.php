<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\pc_portable;

class pcportebleController extends Controller
{
    public function PcPo(Request $request){
        $validat = $request->validate([
            'nom'=>"required|string",
            'cpu'=>"required |string", 
            "gpu"=>"required | string", 
            "ram"=>"required |string", 
            'ssd'=>"required |string", 
            "ecran"=>"required |string", 
            "batries"=>"required |string", 
            "discription"=>"required |string", 
            "prix"=>"required |string", 
        ]);
        $pcpot=pc_portable::create($validat);
        return response()->json([
            "message"=>"pc ajouter avec secuss", 
            "data"=>$pcpot
        ],201);
    }

}
