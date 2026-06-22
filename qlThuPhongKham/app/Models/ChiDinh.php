<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ChiDinh extends Model
{
    protected $table = 'chi_dinh';

    protected $fillable = [
        'kham_benh_id',
        'dich_vu_id',
        'phong_id',             // 👈 Mới thêm: Nơi thực hiện dịch vụ
        'bac_si_thuc_hien_id',  // 👈 Mới thêm: Người thực hiện (ví dụ BS mổ)
        'trang_thai',
        'ket_qua'
    ];

    // 🔗 Quan hệ với ca Khám bệnh (Nơi phát ra chỉ định này)
    public function khamBenh(): BelongsTo
    {
        return $this->belongsTo(KhamBenh::class, 'kham_benh_id');
    }

    // 🔗 Quan hệ với Dịch vụ (Tên dịch vụ: Nhổ răng, Chụp phim...)
    public function dichVu(): BelongsTo
    {
        return $this->belongsTo(DichVu::class, 'dich_vu_id');
    }

    // 🔗 Quan hệ với Phòng thực hiện (Rất quan trọng để lọc danh sách tại phòng)
    public function phong(): BelongsTo
    {
        return $this->belongsTo(PhongKham::class, 'phong_id');
    }

    // 🔗 Quan hệ với Bác sĩ thực hiện (Khác với bác sĩ khám ban đầu)
    public function bacSiThucHien(): BelongsTo
    {
        return $this->belongsTo(BacSi::class, 'bac_si_thuc_hien_id');
    }

    // 🔗 Quan hệ với Lịch sử răng (Nếu chỉ định này là làm răng)
    public function lichSuRang(): HasMany
    {
        return $this->hasMany(LichSuRang::class, 'chi_dinh_id');
    }
}