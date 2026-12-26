<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\accesiore;

class AccesioreController extends Controller
{
    public function accesiore(Request $request){
        $validat=$request->validate([
            "name"=>"required",
            "description"=>"required",
            "prix"=>"required",
             "image"=>"required|image|max:3000"
        ]);
        $validat['image'] = $request->file('image')
        ->store('accesiore', 'public');
        $accesiore=accesiore::create($validat);
        return response()->json([
            "message"=>"accesior ajoute avec succsece",
            "data"=>$accesiore
        ]);
    }
    public function zbi(){
        return response()->json(accesiore::all());
    }
     public function update(Request $request, $id)
    {
        $pcc = accesiore::find($id);

        if (!$pcc) {
            return response()->json([
                'message' => 'Aucun PC trouvé',
            ], 404);
        }

       $validated = $request->validate([
            "name"=>"required|string",
            "description"=>"required|string",
            "image"=>"required|image|max:3000",
            "prix"=>"required|string",
            
        ]);

        // Remove image from normal fields before updating
        unset($validated['image']);

        // Update the new image only if one was selected
        if ($request->hasFile('image')) {

            $newImage = $request->file('image')
                ->store('accesiore', 'public');

            // Delete the previous image if it exists
            

            $validated['image'] = $newImage;
        }

        $pcc->update($validated);

        return response()->json([
            'message' => 'PC modifié avec succès',
            'pc' => $pcc->fresh(),
        ], 200);
    }
    public function delete($id){
        $acc=accesiore::find($id);
        if(!$acc){
            return response()->json([
                "message"=>"pc not found"
            ],404);
        }
        $acc->delete();
        return response()->json([
            "message"=>"pc suprimmer aavec succese"
        ],201);
        
    }
}

