<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class PhongKham extends Model
{
    use HasFactory;

    protected $table = 'phong_khams';

    protected $fillable = [
        'ten_phong',
        'loai_phong',
        'bac_si_id',
        'trang_thai',
    ];

    /**
     * Lấy thông tin bác sĩ đang trực tại phòng này
     */
    public function bacSi(): BelongsTo
    {
        return $this->belongsTo(BacSi::class, 'bac_si_id');
    }

    /**
     * Lấy danh sách các ca tiếp đón (bệnh nhân) đang ở phòng này
     */
    public function danhSachTiepDon(): HasMany
    {
        return $this->hasMany(TiepDon::class, 'phong_id');
    }

    /**
     * Lấy danh sách các chỉ định thực hiện tại phòng này (dành cho phòng phẫu thuật/cận lâm sàng)
     */
    public function danhSachChiDinh(): HasMany
    {
        return $this->hasMany(ChiDinh::class, 'phong_id');
    }

    /**
     * Scope để lọc nhanh các phòng đang trống
     */
    public function scopeTrong($query)
    {
        return $query->where('trang_thai', 0);
    }
    // Trong file PhongKham.php thêm hàm này:
public function lichSuTieuHao()
{
    return $this->hasMany(VatTuTieuHao::class, 'phong_id');
}
}