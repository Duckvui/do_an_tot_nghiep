<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ThanhToanDatLich extends Model
{
    use HasFactory;

    protected $table = 'thanh_toan_dat_lich';

    protected $fillable = [

        'dat_lich_id',

        'vi_tien_id',

        'so_tien',

        'hinh_thuc_thanh_toan',

        'trang_thai',

        'ma_giao_dich',

        'ghi_chu',
    ];

    public function datLich()
    {
        return $this->belongsTo(
            DatLich::class,
            'dat_lich_id'
        );
    }

    public function viTien()
    {
        return $this->belongsTo(
            ViTien::class,
            'vi_tien_id'
        );
    }
}