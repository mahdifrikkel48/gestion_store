<?php

namespace App\Http\Controllers;

use App\Models\Pc;
use Illuminate\Http\Request;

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
            'image'       => 'required|image|max:3000',
        ]);

        // $validated (b "d"), machi $validate
        $validated['image'] = $request->file('image')->store('pcportable', 'public');

        $pc = Pc::create($validated);

        return response()->json([
            'message' => 'PC ajouté avec succès',
            'data'    => $pc,
        ], 201);
    }

    public function showpc()
    {
        return response()->json(Pc::all());
    }
}