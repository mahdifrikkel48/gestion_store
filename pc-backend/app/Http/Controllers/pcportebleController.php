<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\pc_portable;

class pcportebleController extends Controller
{
    public function PcPo(Request $request)
    {
        $validat = $request->validate([
            'nom' => 'required|string',
            'cpu' => 'required|string',
            'gpu' => 'required|string',
            'ram' => 'required|string',
            'ssd' => 'required|string',
            'ecran' => 'required|string',
            'batries' => 'required|string',
            'discription' => 'required|string',
            'prix' => 'required|string',
            'image' => 'required|image|mimes:jpg,jpeg,png,webp|max:3000',
        ]);

        // Stocker l'image dans storage/app/public/pcportable
        $validat['image'] = $request->file('image')
            ->store('pc', 'public');

        // Enregistrer les informations dans la base de données
        $pcpot = pc_portable::create($validat);

        return response()->json([
            'message' => 'PC portable ajouté avec succès',
            'data' => $pcpot,
            'image_url' => asset('storage/' . $pcpot->image),
        ], 201);
    }

    public function afficher()
    {
        return response()->json(
            pc_portable::all()
        );
    }
}
