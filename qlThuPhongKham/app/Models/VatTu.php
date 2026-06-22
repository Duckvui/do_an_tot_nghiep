<?php

namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class VatTu extends Model {
    protected $table = 'vat_tu';
    // Đảm bảo các cột này khớp với Migration bạn đã tạo
    protected $fillable = ['ten_vat_tu', 'don_vi_tinh', 'so_luong_ton', 'gia_von_nhap'];

    // Bạn có thể thêm quan hệ này để xem vật tư này đã từng dùng ở những đâu
    public function chiTietSuDungVatTus() {
        return $this->hasMany(ChiTietSuDungVatTu::class, 'vat_tu_id');
    }
}