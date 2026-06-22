<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class ChiTietVatTuTieuHao extends Model {
    protected $table = 'chi_tiet_vat_tu_tieu_hao';
    protected $fillable = ['tieu_hao_id', 'vat_tu_id', 'so_luong', 'don_gia_tai_thoi_diem_dung', 'thanh_tien'];

    public function vatTu() {
        return $this->belongsTo(VatTu::class, 'vat_tu_id');
    }
}