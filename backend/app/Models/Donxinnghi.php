<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DonXinNghi extends Model
{
    protected $fillable = [

        'tai_khoan_id',
        'tu_ngay',
        'den_ngay',
        'ly_do',
        'trang_thai',
    ];

    public function taiKhoan()
    {
        return $this->belongsTo(
            TaiKhoan::class
        );
    }
}