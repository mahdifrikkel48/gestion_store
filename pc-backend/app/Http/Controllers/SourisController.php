<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\seris;

class SourisController extends Controller
{
    public function souris(Request $request){
        $validate=$request->validate([
            "name"=>"required|string",
            "discription"=>"required|string",
            "image"=>"required|image|max:3000",
            "prix"=>"required|string",

        ]);
       $validate['image'] = $request->file('image')
        ->store('souris', 'public');
        $souris=seris::create($validate);
        return response()->json([
            "message"=>"souris ajouter avec succese",
            "data"=>$souris
        ]);      
        
    }
    public function souri(){
        return response()->json(seris::all());
    }
     public function update(Request $request, $id)
    {
        $pcc = seris::find($id);

        if (!$pcc) {
            return response()->json([
                'message' => 'Aucun PC trouvé',
            ], 404);
        }

       $validated = $request->validate([
            "name"=>"required|string",
            "discription"=>"required|string",
            "image"=>"required|image|max:3000",
            "prix"=>"required|string",
            
        ]);

        // Remove image from normal fields before updating
        unset($validated['image']);

        // Update the new image only if one was selected
        if ($request->hasFile('image')) {

            $newImage = $request->file('image')
                ->store('souris', 'public');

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
        $souris=souris::find($id);
        if(!$souris){
            return response()->json([
                "message"=>"pc not found"
            ],404);
        }
        $souris->delete();
        return response()->json([
            "message"=>"pc suprimmer aavec succese"
        ],201);
        
    }
}
