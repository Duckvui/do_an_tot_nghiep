<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Thuoc extends Model
{
    protected $table = 'thuoc';
    protected $fillable = ['ten_thuoc','gia','don_vi','so_luong_ton'];
}
