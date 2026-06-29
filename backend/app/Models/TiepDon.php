<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;

class TiepDon extends Model
{
    protected $table = 'tiep_don';

    protected $fillable = [
        'benh_nhan_id',
        'bac_si_id',
        'dich_vu_id',
        'phong_id',
        'trang_thai',
        'thoi_gian',
        // --- CÁC TRƯỜNG MỚI THÊM ĐỂ XỬ LÝ STT VÀ CHÈN HÀNG ---
        'stt',           // Số thứ tự reset theo ngày
        'gio_hen',       // Giờ hẹn (HH:mm:ss)
        'loai_tiep_don', // 'vang_lai' hoặc 'dat_lich'
        'trang_thai_dich_vu' // Giữ lại nếu bạn đang dùng
    ];

    // Quan hệ với Bệnh nhân
    public function benhNhan(): BelongsTo {
        return $this->belongsTo(BenhNhan::class, 'benh_nhan_id');
    }

    // Quan hệ với Bác sĩ
    public function bacSi(): BelongsTo {
        return $this->belongsTo(BacSi::class, 'bac_si_id');
    }

    // Quan hệ với Dịch vụ
    public function dichVu(): BelongsTo {
        return $this->belongsTo(DichVu::class, 'dich_vu_id');
    }

    // Quan hệ với Phòng khám
    public function phongKham(): BelongsTo {
        return $this->belongsTo(PhongKham::class, 'phong_id');
    }

    // Quan hệ với Hóa đơn
    public function hoaDon(): HasOne {
        return $this->hasOne(HoaDon::class, 'tiep_don_id');
    }

    // Quan hệ với bảng Khám bệnh
    public function khamBenh(): HasOne {
        return $this->hasOne(KhamBenh::class, 'tiep_don_id');
    }
    public function phong()
{
    return $this->belongsTo(
        PhongKham::class,
        'phong_id'
    );
}
}