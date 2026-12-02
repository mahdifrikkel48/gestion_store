<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\PcController;

Route::post('/login', [AdminController::class, 'login']);
Route::POSt('/addpc' , [PcController::class , 'Store']);