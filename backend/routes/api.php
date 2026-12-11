<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CheckUserController;
use App\Http\Controllers\AuthController;

Route::get('/check-user', CheckUserController::class);
Route::post('/login', [AuthController::class, 'login']);
Route::middleware('auth:sanctum')->get('/me', [AuthController::class, 'me']);

