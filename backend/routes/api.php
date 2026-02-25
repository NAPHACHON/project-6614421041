<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\MovieController;
use App\Http\Controllers\SeatController;
use Illuminate\Support\Facades\Route;

// Movies CRUD
Route::get('/movies', [MovieController::class, 'index']);
Route::post('/movies', [MovieController::class, 'store']);
Route::get('/movies/{movie}', [MovieController::class, 'show']);
Route::put('/movies/{movie}', [MovieController::class, 'update']);
Route::delete('/movies/{movie}', [MovieController::class, 'destroy']);

// Seats
Route::get('/movies/{movie}/seats', [SeatController::class, 'index']);
Route::post('/movies/{movie}/seats/{seat}/book', [SeatController::class, 'book']);
Route::post('/movies/{movie}/seats/{seat}/cancel', [SeatController::class, 'cancel']);

// Auth Routes
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', [AuthController::class, 'user']);
    Route::post('/logout', [AuthController::class, 'logout']);
});

