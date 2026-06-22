<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\DonThuoc;
use App\Models\ChiTietDonThuoc;
use App\Models\Thuoc;
use App\Models\ChiTietHoaDon;

class DonThuocController extends Controller
{
    public function create(Request $req)
    {
        return DonThuoc::create([
            'kham_benh_id' => $req->kham_benh_id,
            'ghi_chu' => $req->ghi_chu
        ]);
    }

    public function addThuoc(Request $req)
    {
        $thuoc = Thuoc::findOrFail($req->thuoc_id);

        // trừ kho
        $thuoc->decrement('so_luong_ton', $req->so_luong);

        // thêm vào đơn
        $ct = ChiTietDonThuoc::create([
            'don_thuoc_id' => $req->don_thuoc_id,
            'thuoc_id' => $req->thuoc_id,
            'so_luong' => $req->so_luong,
            'lieu_dung' => $req->lieu_dung
        ]);

        // thêm vào hóa đơn
        ChiTietHoaDon::create([
            'hoa_don_id' => $req->hoa_don_id,
            'loai' => 'thuoc',
            'ten' => $thuoc->ten_thuoc,
            'so_luong' => $req->so_luong,
            'don_gia' => $thuoc->gia,
            'thanh_tien' => $thuoc->gia * $req->so_luong
        ]);

        return $ct;
    }
}