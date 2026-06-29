<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class HoaDon extends Model
{
    use HasFactory;

    protected $table = 'hoa_don';

    // Bổ sung các trường tiền mặt và ca_id mới vào đây
    protected $fillable = [
        'tiep_don_id',
        'ca_id', // 👈 Trường mới
        'tong_tien',
        'tien_khach_dua', // 👈 Trường mới
        'tien_tra_lai',   // 👈 Trường mới
        'trang_thai',
        'phuong_thuc_thanh_toan', // 👈 Trường mới
        'thoi_diem_thanh_toan',
    ];

    // Cấu hình ép kiểu dữ liệu
    protected $casts = [
        'tong_tien' => 'decimal:2',
        'tien_khach_dua' => 'decimal:2', // 👈 Trường mới
        'tien_tra_lai' => 'decimal:2',   // 👈 Trường mới
        'thoi_diem_thanh_toan' => 'datetime',
    ];
    
    public function chiTiet(){
        return $this->hasMany(ChiTietHoaDon::class);
    }
    /**
     * Mối quan hệ cũ của bạn với bảng Tiếp đón
     */
    public function tiepDon(): BelongsTo
    {
        return $this->belongsTo(TiepDon::class, 'tiep_don_id');
    }

    /**
     * 👇 MỐI QUAN HỆ MỚI: Hóa đơn này được thu trong ca làm việc tiền mặt nào
     */
    public function caTienMat(): BelongsTo
    {
        return $this->belongsTo(CaLamViecTienMat::class, 'ca_id');
    }
}