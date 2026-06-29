<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

use App\Models\DichVu;
use App\Models\TiepDon;
use App\Models\KhamBenh;
use App\Models\DatLich;
use App\Models\TaiKhoan;

class BenhNhan extends Model
{
    /**
     * =========================
     * TABLE
     * =========================
     */

    protected $table =
        'benh_nhan';

    /**
     * =========================
     * FILLABLE
     * =========================
     */

    protected $fillable = [

        'tai_khoan_id',

        'ho_ten',

        'ngay_sinh',

        'gioi_tinh',

        'so_dien_thoai',

        'dia_chi'
    ];

    /**
     * =========================
     * TÀI KHOẢN
     * =========================
     */

    public function taiKhoan()
    {
        return $this->belongsTo(

            TaiKhoan::class,

            'tai_khoan_id'
        );
    }

    /**
     * =========================
     * TIẾP ĐÓN
     * =========================
     */

    public function tiepDons()
    {
        return $this->hasMany(

            TiepDon::class,

            'benh_nhan_id'
        );
    }

    /**
     * =========================
     * DỊCH VỤ
     * =========================
     */

    public function dichvus()
    {
        return $this->belongsToMany(

            DichVu::class,

            'tiep_don',

            'benh_nhan_id',

            'dich_vu_id'
        );
    }

    /**
     * =========================
     * 1 LẦN KHÁM HIỆN TẠI
     * =========================
     */

    public function khambenh()
    {
        return $this->hasOneThrough(

            KhamBenh::class,

            TiepDon::class,

            'benh_nhan_id',

            'tiep_don_id',

            'id',

            'id'
        );
    }

    /**
     * =========================
     * TẤT CẢ LỊCH SỬ KHÁM
     * =========================
     */

    public function khamBenhs()
    {
        return $this->hasManyThrough(

            KhamBenh::class,

            TiepDon::class,

            'benh_nhan_id',

            'tiep_don_id',

            'id',

            'id'
        );
    }

    /**
     * =========================
     * ĐẶT LỊCH
     * =========================
     */

    public function datLiches()
    {
        return $this->hasMany(

            DatLich::class,

            'benh_nhan_id',

            'id'
        );
    }
    public function donThuocs()
{
    return DonThuoc::whereHas(

        'khamBenh.tiepDon',

        function ($q) {

            $q->where(

                'benh_nhan_id',

                $this->id
            );
        }
    );
}
public function chiDinhs()
{
    return ChiDinh::whereHas(

        'khamBenh.tiepDon',

        function ($q) {

            $q->where(

                'benh_nhan_id',

                $this->id
            );
        }
    );
}
}