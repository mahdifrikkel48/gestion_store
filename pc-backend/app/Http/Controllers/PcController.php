<?php

namespace App\Http\Controllers;

use App\Models\Pc;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class PcController extends Controller
{
    public function Store(Request $request)
    {
        $validated = $request->validate([
            'title'       => 'required|string',
            'prise'       => 'required|string',
            'discription' => 'required|string',
            'cpu'         => 'required|string',
            'gpu'         => 'required|string',
            'ram'         => 'required|string',
            'rom'         => 'required|string',
            'psu'         => 'required|string',
            'cartemere'   => 'required|string',
            'biotier'     => 'required|string',
            'image'       => 'required|image|mimes:jpg,jpeg,png,webp|max:3000',
        ]);

        $validated['image'] = $request->file('image')
            ->store('pcportable', 'public');

        $pc = Pc::create($validated);

        return response()->json([
            'message' => 'PC ajouté avec succès',
            'data' => $pc,
        ], 201);
    }

    public function showpc()
    {
        return response()->json(Pc::all());
    }

    public function update(Request $request, $id)
    {
        $pcc = Pc::find($id);

        if (!$pcc) {
            return response()->json([
                'message' => 'Aucun PC trouvé',
            ], 404);
        }

        $validated = $request->validate([
            'title'       => 'required|string',
            'prise'       => 'required|string',
            'discription' => 'required|string',
            'cpu'         => 'required|string',
            'gpu'         => 'required|string',
            'ram'         => 'required|string',
            'rom'         => 'required|string',
            'psu'         => 'required|string',
            'cartemere'   => 'required|string',
            'biotier'     => 'required|string',
            'image'       => 'nullable|image|mimes:jpg,jpeg,png,webp|max:3000',
        ]);

        // Remove image from normal fields before updating
        unset($validated['image']);

        // Update the new image only if one was selected
        if ($request->hasFile('image')) {

            $newImage = $request->file('image')
                ->store('pcportable', 'public');

            // Delete the previous image if it exists
            if ($pcc->image) {
                Storage::disk('public')->delete($pcc->image);
            }

            $validated['image'] = $newImage;
        }

        $pcc->update($validated);

        return response()->json([
            'message' => 'PC modifié avec succès',
            'pc' => $pcc->fresh(),
        ], 200);
    }
    public function Delet($id){
        $pcd=Pc::find($id);
        if(!$pcd){
            return response()->json([
                "message"=>" pc introvoute"

            ],404);

        }
        $pcd->delete();
        return response()->json([
            "message"=>"pc suprimer avec succes"
        ],200);
    }
}
