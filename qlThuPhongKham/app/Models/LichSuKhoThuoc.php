<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class LichSuKhoThuoc extends Model
{
    use HasFactory;

    /**
     * TABLE
     */

    protected $table =
        'lich_su_kho_thuoc';

    /**
     * FILLABLE
     */

    protected $fillable = [

        'thuoc_id',

        'trang_thai',

        'so_luong',
        'gia_nhap',
        'gia_xuat',
        'ghi_chu'
    ];

    /**
     * =========================
     * THUỐC
     * =========================
     */

    public function thuoc()
    {
        return $this->belongsTo(
            Thuoc::class
        );
    }
}