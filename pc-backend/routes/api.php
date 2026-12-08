<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\PcController;
use App\Http\Controllers\pcportebleController;
use App\Http\Controllers\erancontroller;
use App\Http\Controllers\ClavierController;

Route::post('/login', [AdminController::class, 'login']);
Route::POSt('/addpc' , [PcController::class , 'Store']);
Route::post('/addpcpo' , [pcportebleController::class , "PcPo"]);
Route::post("addecran", [erancontroller::class, "AddEcran"]);
Route::post("/clavier" ,[ClavierController::class , "clavier"]);