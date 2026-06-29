<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class GiaoDichQuy extends Model
{
    use HasFactory;

    protected $table =
        'giao_dich_quys';

    protected $fillable = [

        'quy_id',

        'tai_khoan_id',

        'ca_lam_viec_id',

        'loai',

        'so_tien',

        'so_du_sau_giao_dich',

        'noi_dung'
    ];

    // =========================
    // QUỸ
    // =========================

    public function quy()
    {
        return $this->belongsTo(
            Quy::class,
            'quy_id'
        );
    }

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
    // CA LÀM VIỆC
    // =========================

    public function caLamViec()
    {
        return $this->belongsTo(
            CaLamViecTienMat::class,
            'ca_lam_viec_id'
        );
    }
}