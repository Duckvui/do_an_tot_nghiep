<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class CaLamViecTienMat extends Model
{
    use HasFactory;

    // Định nghĩa tên bảng thực tế trong DB
    protected $table = 'ca_lam_viec_tien_mat';

    // Các trường được phép fill dữ liệu vào bảng
    protected $fillable = [
        'tai_khoan_id',
        'diem_danh_id',
        'quy_id',
        'trang_thai',
        'thoi_diem_mo',
        'thoi_diem_chot',
        'tien_dau_ca',
        'tong_tien_mat_thu',
        'tong_tien_mat_chi',
        'tien_ly_thuyet',
        'tien_thuc_te',
        'chenh_lech',
        'ghi_chu',
    ];

    // Ép kiểu dữ liệu khi lấy ra từ DB
    protected $casts = [
        'thoi_diem_mo' => 'datetime',
        'thoi_diem_chot' => 'datetime',
        'tien_dau_ca' => 'decimal:2',
        'tong_tien_mat_thu' => 'decimal:2',
        'tong_tien_mat_chi' => 'decimal:2',
        'tien_ly_thuyet' => 'decimal:2',
        'tien_thuc_te' => 'decimal:2',
        'chenh_lech' => 'decimal:2',
    ];

    /**
     * Mối quan hệ: Ca này thuộc về Nhân viên (Tài khoản) nào trực
     */
    public function taiKhoan(): BelongsTo
    {
        return $this->belongsTo(TaiKhoan::class, 'tai_khoan_id');
    }

    /**
     * Mối quan hệ: Ca này gắn liền với lượt Điểm danh nào
     */
    public function diemDanh(): BelongsTo
    {
        return $this->belongsTo(DiemDanh::class, 'diem_danh_id');
    }

    /**
     * Mối quan hệ: Một ca làm việc thu nhiều Hóa đơn tiền mặt
     */
    public function hoaDons(): HasMany
    {
        return $this->hasMany(HoaDon::class, 'ca_id');
    }

    /**
     * Mối quan hệ: Một ca làm việc có nhiều Phiếu thu/chi ngoài phát sinh
     */
    public function phieuThuChis(): HasMany
    {
        return $this->hasMany(PhieuThuChiCa::class, 'ca_id');
    }
}