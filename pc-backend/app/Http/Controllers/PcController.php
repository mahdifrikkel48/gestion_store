<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Pc;
class PcController extends Controller
{
    public function Store(Request $request){
        $validated = $request->validate([
            'title'=>'required|string',
            'prise'=>'required|string',
            'discription'=>'required|string',
            'cpu'=>'required|string',
            'gpu'=>'required|string',
            'ram'=>'required|string',
            'rom'=>'required|string',
            'psu'=>'required|string',
            'cartemere'=>'required|string',
            'biotier'=>'required|string'
        ]);
        $pc=Pc::create($validated);
        return response()->json([
            'message'=>'pc ajouter avec sucssec',
            'data'=>$pc
        ],201);
    }
    public function showpc(){
        return response()->json(Pc::All());
    }
}
