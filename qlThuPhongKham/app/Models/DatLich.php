<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DatLich extends Model
{
    protected $table = 'dat_liches';

    protected $fillable = [

        'tai_khoan_id',

        'benh_nhan_id',

        'bac_si_id',

        'dich_vu_id',

        'phong_id',

        'kham_benh_id',

        'ngay_hen',

        'gio_hen',

        'loai_dat_lich',

        'tinh_trang',

        'ghi_chu'
    ];

    // =====================================
    // TÀI KHOẢN
    // =====================================

    public function taiKhoan()
    {

        return $this->belongsTo(

            TaiKhoan::class,

            'tai_khoan_id'
        );
    }

    // =====================================
    // BỆNH NHÂN
    // =====================================

    public function benhNhan()
    {

        return $this->belongsTo(

            BenhNhan::class,

            'benh_nhan_id'
        );
    }

    // =====================================
    // BÁC SĨ
    // =====================================

    public function bacSi()
    {

        return $this->belongsTo(

            BacSi::class,

            'bac_si_id'
        );
    }

    // =====================================
    // DỊCH VỤ
    // =====================================

    public function dichVu()
    {

        return $this->belongsTo(

            DichVu::class,

            'dich_vu_id'
        );
    }

    // =====================================
    // PHÒNG
    // =====================================

    public function phong()
    {

        return $this->belongsTo(

            PhongKham::class,

            'phong_id'
        );
    }

    // =====================================
    // KHÁM BỆNH
    // =====================================

    public function khamBenh()
    {

        return $this->belongsTo(

            KhamBenh::class,

            'kham_benh_id'
        );
    }
}