<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class LichSuRang extends Model
{
    use HasFactory;

    protected $table = 'lich_su_rang';

    protected $fillable = [
        'benh_nhan_id',
        'kham_benh_id',
        'chi_dinh_id',
        'so_rang',
        'benh_ly',
        'phuong_phap',
    ];

    // Quan hệ ngược lại với Bệnh nhân
    public function benhNhan()
    {
        return $this->belongsTo(BenhNhan::class, 'benh_nhan_id');
    }

    // Quan hệ với lần Khám bệnh
    public function khamBenh()
    {
        return $this->belongsTo(KhamBenh::class, 'kham_benh_id');
    }

    // Quan hệ then chốt: Nối với Chỉ định dịch vụ
    public function chiDinh()
    {
        return $this->belongsTo(ChiDinh::class, 'chi_dinh_id');
    }
}