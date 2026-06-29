<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DiemDanh extends Model
{
    protected $table = 'diem_danh';
    protected $fillable = ['tai_khoan_id', 'ngay', 'gio_vao', 'gio_ra', 'trang_thai', 'ghi_chu'];

    public function taiKhoan() {
        return $this->belongsTo(TaiKhoan::class, 'tai_khoan_id');
    }
}