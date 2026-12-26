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
            'image' => 'image|mimes:jpg,jpeg,png,webp|max:3000',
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
     public function update(Request $request, $id)
    {
        $pcc = pc_portable::find($id);

        if (!$pcc) {
            return response()->json([
                'message' => 'Aucun PC trouvé',
            ], 404);
        }

       $validated = $request->validate([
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

        // Remove image from normal fields before updating
        unset($validated['image']);

        // Update the new image only if one was selected
        if ($request->hasFile('image')) {

            $newImage = $request->file('image')
                ->store('pc', 'public');

            // Delete the previous image if it exists
            

            $validated['image'] = $newImage;
        }

        $pcc->update($validated);

        return response()->json([
            'message' => 'PC modifié avec succès',
            'pc' => $pcc->fresh(),
        ], 200);
    }
    public function delet($id){
        $pc=pc_portable::find($id);
        if(!$pc){
            return response()->json([
                "message"=>"ocunn pc trouver"
            ],404);
        }
        $pc->delete();
        return response()->json([
            "message"=>"pc suprimer avec succese"
        ],200);
    }
}
