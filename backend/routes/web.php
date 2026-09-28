<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;

Route::post('/api/browser/login', [AuthController::class, 'login'])
    ->middleware('throttle:10,1')->name('browser.login');
Route::post('/api/browser/logout', [AuthController::class, 'logout'])
    ->middleware('auth:sanctum');

Route::get('/', function () {
    return view('welcome');
});
