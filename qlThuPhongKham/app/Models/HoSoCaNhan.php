<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;

class HoSoCaNhan extends Model
{
    // Chỉ định tên bảng nếu không theo chuẩn số nhiều của Laravel
    protected $table = 'ho_so_ca_nhan';

    // Các trường có thể gán dữ liệu hàng loạt (Mass Assignment)
    protected $fillable = [
        'tai_khoan_id',
        'ho_ten',
        'avatar',
        'ngay_sinh',
        'gioi_tinh',
        'so_dien_thoai',
        'dia_chi',
        'cccd',
        'email',
    ];

    /**
     * Mối quan hệ 1:1 với Tài khoản (Hồ sơ này của tài khoản nào?)
     */
    public function taiKhoan(): BelongsTo
    {
        return $this->belongsTo(TaiKhoan::class, 'tai_khoan_id');
    }

}