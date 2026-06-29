<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ChiTietSuDungVatTu extends Model
{
    protected $table = 'chi_tiet_su_dung_vat_tu';

    protected $fillable = [
        'tieu_hao_id',      // ID của bảng VatTuTieuHao
        'vat_tu_id',        // ID của bảng VatTu
        'so_luong',         // Số lượng thực tế đã dùng
        'don_gia_luc_dung', // Lưu lại giá vốn tại thời điểm phẫu thuật
        'thanh_tien'        // so_luong * don_gia_luc_dung
    ];

    /**
     * Quan hệ với bảng Master (Phiếu tiêu hao)
     */
    public function tieuHao()
    {
        return $this->belongsTo(VatTuTieuHao::class, 'tieu_hao_id');
    }

    /**
     * Quan hệ với bảng danh mục Vật Tư
     */
    public function vatTu()
    {
        return $this->belongsTo(VatTu::class, 'vat_tu_id');
    }
}