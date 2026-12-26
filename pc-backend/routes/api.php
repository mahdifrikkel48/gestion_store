<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\PcController;
use App\Http\Controllers\pcportebleController;
use App\Http\Controllers\erancontroller;
use App\Http\Controllers\ClavierController;
use App\Http\Controllers\SourisController;
use App\Http\Controllers\AccesioreController;

Route::post('/login', [AdminController::class, 'login']);
Route::POSt('/addpc' , [PcController::class , 'Store']);
Route::post('/addpcpo' , [pcportebleController::class , "PcPo"]);
Route::post("addecran", [erancontroller::class, "AddEcran"]);
Route::post("/clavier" ,[ClavierController::class , "clavier"]);
Route::post("/souris" ,[SourisController::class , "souris"]);
Route::post("/accesior" ,[AccesioreController::class , "accesiore"]);
Route::get("/homme" , [PcController::class , "showpc"]);
Route::get("/addpcpo" , [pcportebleController::class , "afficher"]);
Route::get('/ecran' , [erancontroller::class , "Afficher"]);
Route::get("/souri" ,[SourisController::class , "souri"]);
Route::get('/add', [ClavierController::class , "Add"]);
Route::get('/af', [AccesioreController::class, "zbi"]);
Route::put("/update/{id}" , [PcController::class , "update"]);
Route::put("/updat/{id}", [pcportebleController::class , "update"]);
Route::put("/updates/{id}", [ClavierController::class , "update"]);
Route::put("/updatess/{id}", [erancontroller::class , "update"]);
Route::put("/updater/{id}", [SourisController::class , "update"]);
Route::put("/updatea/{id}", [AccesioreController::class , "update"]);
Route::delete("/deletepc/{id}",[pcController::class , "Delet"]);
Route::delete("deletepcpo/{id}",[pcportebleController::class , "delet"]);
Route::delete("deleteecran/{id}" ,[erancontroller::class , "delete"]);
Route::delete("deleteclavier/{id}", [ClavierController::class , "delete"]);
Route::delete("deletesouris/{id}", [SourisController::class , "delete"]);
Route::delete("deleteacc/{id}", [AccesioreController::class , "delete"]);
