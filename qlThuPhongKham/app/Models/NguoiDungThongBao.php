<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class NguoiDungThongBao extends Model
{
    protected $table =
        'nguoi_dung_thong_baos';

    protected $fillable = [

        'tai_khoan_id',

        'thong_bao_id',

        'da_doc',
    ];

    public function thongBao()
    {
        return $this->belongsTo(
            ThongBao::class
        );
    }

    public function taiKhoan()
    {
        return $this->belongsTo(
            TaiKhoan::class
        );
    }
}