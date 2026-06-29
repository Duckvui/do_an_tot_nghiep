<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class GiaoDichVi extends Model
{
    use HasFactory;

    protected $table = 'giao_dich_vi';

    protected $fillable = [

        'vi_tien_id',

        'so_tien',

        'loai',

        'trang_thai',

        'ma_giao_dich',

        'cong_thanh_toan',

        'noi_dung',
    ];

    // =========================
    // RELATION
    // =========================

    public function viTien()
    {
        return $this->belongsTo(
            ViTien::class,
            'vi_tien_id'
        );
    }
}