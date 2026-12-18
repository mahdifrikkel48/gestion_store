<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\clavier;

class ClavierController extends Controller
{
    public function clavier(Request $request)
    {
        $validat = $request->validate([
            "taille" => "required|string",
            "switch" => "required|string",
            "titre" => "required|string",
            "rgb" => "required|string",
            "type" => "required|string",
            "prix" => "required|string",
            "connection" => "required|string",
            "image" => "required|image|max:3000"
        ]);

        // Stocker l'image dans storage/app/public/clavier
        $validat['image'] = $request->file('image')
            ->store('clavier', 'public');

        // Enregistrer toutes les informations avec le chemin de l'image
        $clavier = clavier::create($validat);

        return response()->json([
            "message" => "CLAVIER AJOUTE AVEC SUCCES",
            "data" => $clavier
        ]);
    }

    // Afficher tous les claviers
    public function Add()
    {
        return response()->json(clavier::all());
    }
}
