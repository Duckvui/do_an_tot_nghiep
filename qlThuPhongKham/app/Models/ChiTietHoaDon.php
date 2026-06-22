<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ChiTietHoaDon extends Model
{
    protected $table = 'chi_tiet_hoa_don';
    public $timestamps = false;

    protected $fillable = ['hoa_don_id','loai','ten','so_luong','don_gia','thanh_tien'];
}