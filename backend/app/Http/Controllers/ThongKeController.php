<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ThongKeController extends Controller
{

    // ============================================
    // TỔNG QUAN
    // ============================================

public function tongQuan(Request $request)
{
    $thang = $request->thang;
    $nam = $request->nam;

    $tongBenhNhan = DB::table('kham_benh')
        ->whereMonth('created_at', $thang)
        ->whereYear('created_at', $nam)
        ->count();

    // Doanh thu hóa đơn
    $doanhThuHoaDon = DB::table('hoa_don')
        ->whereMonth('created_at', $thang)
        ->whereYear('created_at', $nam)
        ->sum('tong_tien');

    // Doanh thu bán thuốc ngoài
    $doanhThuThuocNgoai = DB::table('lich_su_kho_thuoc')
        ->where('trang_thai', 'xuat_ngoai')
        ->whereMonth('created_at', $thang)
        ->whereYear('created_at', $nam)
        ->selectRaw('SUM(so_luong * gia_xuat) as tong')
        ->value('tong');

    $tongDoanhThu = $doanhThuHoaDon + ($doanhThuThuocNgoai ?? 0);

    $tongThuocBan = DB::table('chi_tiet_don_thuoc')
        ->whereMonth('created_at', $thang)
        ->whereYear('created_at', $nam)
        ->sum('so_luong');

    $tongVatTu = DB::table('chi_tiet_tieu_hao')
        ->whereMonth('created_at', $thang)
        ->whereYear('created_at', $nam)
        ->sum('so_luong');

    return response()->json([
        'tong_benh_nhan' => $tongBenhNhan,
        'tong_doanh_thu' => $tongDoanhThu,
        'tong_thuoc_ban' => $tongThuocBan,
        'tong_vat_tu' => $tongVatTu,
    ]);
}
    // ============================================
    // DOANH THU
    // ============================================

  public function doanhThu(Request $request)
{
    $nam = $request->nam;

    // Doanh thu từ hóa đơn khám
    $hoaDon = DB::table('hoa_don')
        ->select(
            DB::raw('MONTH(created_at) as thang'),
            DB::raw('SUM(tong_tien) as doanh_thu')
        )
        ->whereYear('created_at', $nam)
        ->groupBy(DB::raw('MONTH(created_at)'))
        ->get()
        ->keyBy('thang');

    // Doanh thu bán thuốc ngoài
    $thuocNgoai = DB::table('lich_su_kho_thuoc')
        ->select(
            DB::raw('MONTH(created_at) as thang'),
            DB::raw('SUM(so_luong * gia_xuat) as doanh_thu')
        )
        ->where('trang_thai', 'xuat_ngoai')
        ->whereYear('created_at', $nam)
        ->groupBy(DB::raw('MONTH(created_at)'))
        ->get()
        ->keyBy('thang');

    $result = [];

    for ($i = 1; $i <= 12; $i++) {

        $doanhThuHoaDon =
            $hoaDon[$i]->doanh_thu ?? 0;

        $doanhThuThuoc =
            $thuocNgoai[$i]->doanh_thu ?? 0;

        $result[] = [
            'thang' => $i,
            'doanh_thu' => $doanhThuHoaDon + $doanhThuThuoc,
        ];
    }

    return response()->json($result);
}

    // ============================================
    // BỆNH NHÂN
    // ============================================

    public function benhNhan(Request $request)
    {

        $nam = $request->nam;

        $data = DB::table('kham_benh')
            ->select(
                DB::raw('MONTH(created_at) as thang'),
                DB::raw('COUNT(*) as tong_benh_nhan')
            )
            ->whereYear('created_at', $nam)
            ->groupBy(DB::raw('MONTH(created_at)'))
            ->orderBy('thang')
            ->get();

        return response()->json($data);
    }

    // ============================================
    // THUỐC BÁN
    // ============================================

public function thuocBan(Request $request)
{
    $thang = $request->thang;
    $nam = $request->nam;

    $data = DB::table('chi_tiet_don_thuoc as ct')
        ->join('thuoc as t', 't.id', '=', 'ct.thuoc_id')
        ->select(
            't.id',
            't.ten_thuoc',
            't.gia',
            DB::raw('SUM(ct.so_luong) as tong_ban'),
            DB::raw('SUM(ct.so_luong * t.gia) as doanh_thu')
        )
        ->whereMonth('ct.created_at', $thang)
        ->whereYear('ct.created_at', $nam)
        ->groupBy(
            't.id',
            't.ten_thuoc',
            't.gia'
        )
        ->orderByDesc('tong_ban')
        ->get();

    return response()->json($data);
}
    // ============================================
    // VẬT TƯ
    // ============================================

    public function vatTu(Request $request)
    {

        $thang = $request->thang;
        $nam = $request->nam;

        $data = DB::table('chi_tiet_tieu_hao as ct')
            ->join('vat_tu as vt', 'vt.id', '=', 'ct.vat_tu_id')
            ->select(
                'vt.id',
                'vt.ten_vat_tu',
                DB::raw('SUM(ct.so_luong) as tong_su_dung')
            )
            ->whereMonth('ct.created_at', $thang)
            ->whereYear('ct.created_at', $nam)
            ->groupBy('vt.id', 'vt.ten_vat_tu')
            ->orderByDesc('tong_su_dung')
            ->get();

        return response()->json($data);
    }
public function nhanVien(Request $request)
{

    $thang = $request->thang;
    $nam = $request->nam;

    $data = DB::table('diem_danh as dd')
        ->join('nhan_su as ns', 'ns.tai_khoan_id', '=', 'dd.tai_khoan_id')
        ->select(
            'ns.id',
            'ns.ho_ten',
            DB::raw('COUNT(dd.id) as so_ca_lam')
        )
        ->whereMonth('dd.created_at', $thang)
        ->whereYear('dd.created_at', $nam)
        ->groupBy('ns.id', 'ns.ho_ten')
        ->orderByDesc('so_ca_lam')
        ->get();

    return response()->json($data);
}
public function trangThaiTiepDon(Request $request)
{
    $thang = $request->thang;
    $nam = $request->nam;

    $data = DB::table('tiep_don')
        ->select(
            'trang_thai',
            DB::raw('COUNT(*) as so_luong')
        )
        ->whereMonth('created_at', $thang)
        ->whereYear('created_at', $nam)
        ->groupBy('trang_thai')
        ->get();

    return response()->json($data);
}

public function loaiTiepDon(Request $request)
{
    $thang = $request->thang;
    $nam = $request->nam;

    $data = DB::table('tiep_don')
        ->select(
            'loai',
            DB::raw('COUNT(*) as so_luong')
        )
        ->whereMonth('created_at', $thang)
        ->whereYear('created_at', $nam)
        ->groupBy('loai')
        ->get();

    return response()->json($data);
}
}