<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class VatTuTieuHao extends Model
{
    protected $table = 'vat_tu_tieu_hao';
    
    protected $fillable = [
        'phong_id', 
        'tong_chi_phi_tieu_hao', 
        'ngay_xuat'
    ];

    // Quan hệ: Một phiếu tiêu hao thuộc về một Phòng
    public function phong()
    {
        return $this->belongsTo(PhongKham::class, 'phong_id');
    }

    // Quan hệ: Một phiếu tiêu hao có nhiều chi tiết vật tư
    public function chiTiet()
    {
        return $this->hasMany(ChiTietSuDungVatTu::class, 'tieu_hao_id');
    }
}