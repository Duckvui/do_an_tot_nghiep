<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class NhanSu extends Model
{
    protected $table = 'nhan_su'; // Đảm bảo tên bảng đúng trong DB

    protected $fillable = [
        'tai_khoan_id', 'ho_ten', 'nam_sinh', 
        'so_dien_thoai', 'que_quan', 'dai_hoc', 
        'chuyen_mon', 'kinh_nghiem', 'ngay_vao_lam'
    ];

    // PHẢI VIẾT CHÍNH XÁC LÀ taiKhoan (không có dấu gạch dưới)
    public function taiKhoan()
    {
        return $this->belongsTo(TaiKhoan::class, 'tai_khoan_id');
    }
}