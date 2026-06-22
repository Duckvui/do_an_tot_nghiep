<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class KhamBenh extends Model
{
    protected $table = 'kham_benh';

    protected $guarded = [];

    /**
     * =========================
     * TIẾP ĐÓN
     * =========================
     */

    public function tiepDon()
    {
        return $this->belongsTo(
            TiepDon::class,
            'tiep_don_id'
        );
    }

    /**
     * =========================
     * BÁC SĨ
     * =========================
     */

    public function bacSi()
    {
        return $this->belongsTo(
            User::class,
            'bac_si_id'
        );
    }

    /**
     * =========================
     * CHỈ ĐỊNH
     * =========================
     */

    public function chiDinh()
    {
        return $this->hasMany(
            ChiDinh::class,
            'kham_benh_id'
        );
    }

    /**
     * =========================
     * LỊCH SỬ RĂNG
     * =========================
     */

    public function lichSuRang()
    {
        return $this->hasMany(
            LichSuRang::class,
            'kham_benh_id'
        );
    }

    /**
     * =========================
     * ĐƠN THUỐC
     * =========================
     */

    public function donThuoc()
{
    return $this->hasOne(
        DonThuoc::class,
        'kham_benh_id'
    );
}

    /**
     * =========================
     * VẬT TƯ TIÊU HAO
     * =========================
     */

    public function vatTuTieuHaos()
    {
        return $this->hasMany(
            VatTuTieuHao::class,
            'kham_benh_id'
        );
    }

    /**
     * =========================
     * TỔNG TIỀN VẬT TƯ
     * =========================
     */

    public function getTongTienVatTuAttribute()
    {
        return $this->vatTuTieuHaos()
            ->sum('tong_tien_vat_tu');
    }
}