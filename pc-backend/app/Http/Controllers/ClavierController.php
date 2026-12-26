<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use App\Models\clavier;

class ClavierController extends Controller
{
    // Ajouter un clavier
    public function clavier(Request $request)
    {
        $validated = $request->validate([
            "taille"      => "required|string",
            "switch"      => "required|string",
            "titre"       => "required|string",
            "rgb"         => "required|string",
            "type"        => "required|string",
            "prix"        => "required|string",
            "connection"  => "required|string",
            "image"       => "nullable|image|mimes:jpg,jpeg,png,webp|max:3000",
        ]);

        // Stocker l'image seulement si elle existe
        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')
                ->store('clavier', 'public');
        }

        $clavier = clavier::create($validated);

        return response()->json([
            "message" => "CLAVIER AJOUTE AVEC SUCCES",
            "data" => $clavier
        ], 201);
    }

    // Afficher tous les claviers
    public function Add()
    {
        return response()->json(clavier::all());
    }

    // Modifier un clavier
    public function update(Request $request, $id)
    {
        $pcc = clavier::find($id);

        if (!$pcc) {
            return response()->json([
                'message' => 'Clavier introuvable'
            ], 404);
        }

        $validated = $request->validate([
            "taille"      => "required|string",
            "switch"      => "required|string",
            "titre"       => "required|string",
            "rgb"         => "required|string",
            "type"        => "required|string",
            "prix"        => "required|string",
            "connection"  => "required|string",
            "image"       => "nullable|image|mimes:jpg,jpeg,png,webp|max:3000",
        ]);

        // Modifier l'image seulement si une nouvelle image existe
        if ($request->hasFile('image')) {

            // Supprimer l'ancienne image
            if ($pcc->image && Storage::disk('public')->exists($pcc->image)) {
                Storage::disk('public')->delete($pcc->image);
            }

            // Enregistrer la nouvelle image
            $validated['image'] = $request->file('image')
                ->store('clavier', 'public');

        } else {
            // Garder l'ancienne image
            unset($validated['image']);
        }

        $pcc->update($validated);

        return response()->json([
            'message' => 'Clavier modifié avec succès',
            'data' => $pcc->fresh()
        ], 200);
    }
    public function delete($id){
        $clavier=clavier::find($id);
        if(!$clavier){
            return response()->json([
                "message"=>"pc introuvable",
            ],404);
        }
        $clavier->delete();
        return response()->json([
            "message"=>"clavier suprimer avec succese"
        ],200);
    }
}
