<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class LichLamViec extends Model
{
    protected $table = 'lich_lam_viecs';

    protected $fillable = [

        'tai_khoan_id',
        'phong_id',
        'ca_lam_viec_id',
        'ngay_lam',
        'trang_thai',
        'ghi_chu'
    ];

    // =========================
    // TÀI KHOẢN
    // =========================

    public function taiKhoan()
    {
        return $this->belongsTo(
            TaiKhoan::class,
            'tai_khoan_id'
        );
    }

    // =========================
    // PHÒNG
    // =========================

    public function phong()
    {
        return $this->belongsTo(
            PhongKham::class,
            'phong_id'
        );
    }

    // =========================
    // CA LÀM
    // =========================

    public function caLamViec()
    {
        return $this->belongsTo(
            CaLamViec::class,
            'ca_lam_viec_id'
        );
    }
}