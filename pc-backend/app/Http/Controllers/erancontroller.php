<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use App\Models\ecran;

class erancontroller extends Controller
{
    // Ajouter un écran
    public function AddEcran(Request $request)
    {
        $validated = $request->validate([
            'resolution' => 'required|string',
            'taille' => 'required|string',
            'type' => 'required|string',
            'marque' => 'required|string',
            'model' => 'required|string',
            'prix' => 'required|string',
            'image' => 'required|image|mimes:jpg,jpeg,png,webp|max:3000',
        ]);

        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')
                ->store('ecrans', 'public');
        }

        $pc = ecran::create($validated);

        return response()->json([
            'message' => 'Ecran ajouté avec succès',
            'data' => $pc
        ], 201);
    }

    // Afficher tous les écrans
    public function Afficher()
    {
        return response()->json(ecran::all());
    }

    // Modifier un écran
    public function update(Request $request, $id)
    {
        $pcc = ecran::find($id);

        if (!$pcc) {
            return response()->json([
                'message' => 'Ecran introuvable'
            ], 404);
        }

        $validated = $request->validate([
            'resolution' => 'required|string',
            'taille' => 'required|string',
            'type' => 'required|string',
            'marque' => 'required|string',
            'model' => 'required|string',
            'prix' => 'required|string',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:3000',
        ]);

        // Vérifier si une nouvelle image existe
        if ($request->hasFile('image')) {

            // Supprimer l'ancienne image
            if ($pcc->image && Storage::disk('public')->exists($pcc->image)) {
                Storage::disk('public')->delete($pcc->image);
            }

            // Enregistrer la nouvelle image
            $validated['image'] = $request->file('image')
                ->store('ecrans', 'public');

        } else {
            // Garder l'ancienne image
            unset($validated['image']);
        }

        $pcc->update($validated);

        return response()->json([
            'message' => 'Ecran modifié avec succès',
            'data' => $pcc->fresh()
        ], 200);
    }
    public function delete($id){
        $ecran=ecran::find($id);
        if(!$ecran){
            return response()->json([
                "message"=>"pc introuvable"
            ], 404);
        }
        $ecran->delete();
        return response()->json([
            "message"=>"pc suprimer avec succese"
        ] ,200);
        
    }
}
