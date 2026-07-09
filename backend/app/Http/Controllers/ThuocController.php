<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\TaiKhoan;
use App\Models\Thuoc;
use App\Models\HoaDon;
use App\Models\DonThuoc;
use App\Models\ChiTietDonThuoc;
use App\Models\TiepDon;
use App\Models\KhamBenh;
use App\Models\BenhNhan;
use App\Models\Quy;
use App\Models\GiaoDichQuy;
use App\Models\LichSuKhoThuoc;

class ThuocController extends Controller
{

    // =====================================================
    // DANH SÁCH
    // =====================================================

    public function index(Request $request)
    {

        $query = Thuoc::query();

        // SEARCH
        if (

            $request->has('search')

            &&

            $request->search != ''

        ) {

            $searchTerm =
                $request->search;

            $query->where(
                'ten_thuoc',
                'LIKE',
                "%{$searchTerm}%"
            )

            ->orWhere(
                'don_vi',
                'LIKE',
                "%{$searchTerm}%"
            );
        }

        $data = $query
            ->latest()
            ->get();

        return response()->json(
            $data
        );
    }

    // =====================================================
    // THÊM THUỐC MỚI
    // =====================================================

    public function store(Request $request)
    {

        $thuoc = Thuoc::create([

            'ten_thuoc' =>
                $request->ten_thuoc,

            'don_vi' =>
                $request->don_vi,

            'gia' =>
                $request->gia,

            'so_luong_ton' =>
                $request->so_luong_ton,
        ]);

        // =========================================
        // LỊCH SỬ KHO
        // =========================================

        LichSuKhoThuoc::create([

            'thuoc_id' =>
                $thuoc->id,

            'trang_thai' =>
                $request->trang_thai
                ?? 'nhap_kho',

            'so_luong' =>
                $request->so_luong_ton,

            'gia_nhap' =>
                $request->gia_nhap,

            'gia_xuat' =>
                $request->gia,

            'ghi_chu' =>
                $request->ghi_chu
                ?? 'Thêm thuốc mới',
        ]);

        return response()->json([

            'message' =>
                'Thêm thuốc thành công',

            'data' => $thuoc
        ]);
    }

    // =====================================================
    // NHẬP THUỐC
    // =====================================================

    public function nhapThuoc(
        Request $request,
        $id
    )
    {

        $thuoc =
            Thuoc::findOrFail($id);

        // =========================================
        // CỘNG TỒN
        // =========================================

        $thuoc->so_luong_ton +=
            $request->so_luong_ton;

        $thuoc->save();

        // =========================================
        // LỊCH SỬ
        // =========================================

        LichSuKhoThuoc::create([

            'thuoc_id' =>
                $thuoc->id,

            'trang_thai' =>
                'nhap_kho',

            'so_luong' =>
                $request->so_luong_ton,

            'gia_nhap' =>
                $request->gia_nhap,

            'gia_xuat' =>
                $thuoc->gia,

            'ghi_chu' =>
                $request->ghi_chu
                ?? 'Nhập thêm tồn kho',
        ]);

        return response()->json([

            'message' =>
                'Nhập tồn thành công'
        ]);
    }

    // =====================================================
    // XUẤT THUỐC NGOÀI
    // =====================================================

public function XuatThuocNgoai(Request $request)
{
try {
    $chiTiet = $request->chi_tiet;

    // =====================================
    // TẠO BỆNH NHÂN KHÁCH LẺ
    // =====================================

    $benhNhan = BenhNhan::create([

        'ho_ten' =>
            $request->ten_khach
            ?? 'Khách lẻ',

        'so_dien_thoai' =>
            $request->so_dien_thoai
            ?? null
    ]);

    // =====================================
    // TẠO TIẾP ĐÓN
    // =====================================

    $tiepDon = TiepDon::create([

        'benh_nhan_id' =>
            $benhNhan->id,

        'bac_si_id' =>
            1,

        'dich_vu_id' =>
            1,

        'loai_tiep_don' =>
            'vang_lai',

        'trang_thai' =>
            'da_thanh_toan',

        'thoi_gian' =>
            now()
    ]);

    // =====================================
    // KHÁM BỆNH FAKE
    // =====================================

    $khamBenh = KhamBenh::create([

        'tiep_don_id' =>
            $tiepDon->id,

        'bac_si_id' =>
            1,

        'trieu_chung' =>
            'Mua thuốc ngoài',

        'ket_luan' =>
            'Khách mua thuốc ngoài'
    ]);

    // =====================================
    // TẠO ĐƠN THUỐC
    // =====================================

    $donThuoc = DonThuoc::create([

        'kham_benh_id' =>
            $khamBenh->id,
        'bac_si_id' =>'1',
    ]);

    $tongTien = 0;

    foreach ($chiTiet as $item) {

        $thuoc = Thuoc::findOrFail(
            $item['thuoc_id']
        );

        // =====================================
        // KIỂM TRA TỒN KHO
        // =====================================

        if (
            $thuoc->so_luong_ton <
            $item['so_luong']
        ) {

            return response()->json([

                'success' => false,

                'message' =>
                    'Thuốc '
                    . $thuoc->ten_thuoc .
                    ' số lượng tồn không đủ để xuất'

            ], 400);
        }

        // =====================================
        // CHI TIẾT ĐƠN THUỐC
        // =====================================

        ChiTietDonThuoc::create([

            'don_thuoc_id' =>
                $donThuoc->id,

            'thuoc_id' =>
                $item['thuoc_id'],

            'so_luong' =>
                $item['so_luong'],

            'lieu_dung' =>
                $item['lieu_dung']
                ?? null
        ]);

        // =====================================
        // TRỪ KHO
        // =====================================

        $thuoc->update([

            'so_luong_ton' =>

                max(
                    0,
                    (int)$thuoc->so_luong_ton
                    -
                    (int)$item['so_luong']
                )
        ]);

        // =====================================
        // LỊCH SỬ KHO
        // =====================================

        LichSuKhoThuoc::create([

            'thuoc_id' =>
                $thuoc->id,

            'trang_thai' =>
                'xuat_ngoai',

            'so_luong' =>
                $item['so_luong'],

            'gia_nhap' =>
                0,

            'gia_xuat' =>
                $item['don_gia'],

            'ghi_chu' =>

                $request->ghi_chu

                ??

                'Xuất thuốc cho khách hàng ngoài '

                .

                ($request->ten_khach ?? '')
        ]);

        // =====================================
        // TÍNH TỔNG TIỀN
        // =====================================

        $tongTien +=

            $item['don_gia']

            *

            $item['so_luong'];
    }

    // =====================================
    // THANH TOÁN
    // =====================================

    $tienKhachDua =

        $request->tien_khach_dua
        ?? 0;

    if ($tienKhachDua < $tongTien) {

        return response()->json([

            'success' => false,

            'message' =>
                'Số tiền khách đưa không đủ'

        ], 400);
    }

    $tienThua =

        $tienKhachDua
        -
        $tongTien;

    // =====================================
    // HÓA ĐƠN
    // =====================================

    $hoaDon = HoaDon::create([

        'tiep_don_id' =>
            $tiepDon->id,

        'tong_tien' =>
            $tongTien,

        'tien_khach_dua' =>
            $tienKhachDua,

        'tien_tra_lai' =>

            $tienThua > 0
            ? $tienThua
            : 0,

        'phuong_thuc_thanh_toan' =>

            $request->phuong_thuc_thanh_toan
            ?? 'tien_mat',

        'trang_thai' =>
            'da_thanh_toan',

        'thoi_diem_thanh_toan' =>
            now()
    ]);

    // =====================================
    // CỘNG QUỸ + LỊCH SỬ QUỸ
    // =====================================

    if (
        ($request->phuong_thuc_thanh_toan ?? 'tien_mat')
        === 'tien_mat'
    ) {

        $quy = Quy::first();

        if ($quy) {

            $quy->increment(
                'so_du_hien_tai',
                $tongTien
            );

            $quy->refresh();

            GiaoDichQuy::create([

                'quy_id' =>
                    $quy->id,

                'tai_khoan_id' =>
                    Auth::id(),

                'loai' =>
                    'thu_tien_mat',

                'so_tien' =>
                    $tongTien,

                'so_du_sau_giao_dich' =>
                    $quy->so_du_hien_tai,

                'noi_dung' =>
                    'Bán thuốc ngoài - Hóa đơn #'
                    .
                    $hoaDon->id,
            ]);
        }
    }

    return response()->json([

        'success' => true,

        'message' =>
            'Xuất thuốc thành công',

        'hoa_don' =>
            $hoaDon,

        'don_thuoc_id' =>
            $donThuoc->id
    ]);

} catch (\Throwable $e) {

    return response()->json([

        'success' => false,

        'message' =>
            $e->getMessage(),

        'line' =>
            $e->getLine()

    ], 500);
}
}
    // =====================================================
    // UPDATE
    // =====================================================

    public function update(
        Request $request,
        $id
    )
    {

        $thuoc =
            Thuoc::findOrFail($id);

        $thuoc->update(
            $request->all()
        );

        return response()->json([

            'message' =>
                'Cập nhật thành công'
        ]);
    }

    // =====================================================
    // DELETE
    // =====================================================

    public function destroy($id)
    {

        Thuoc::destroy($id);

        return response()->json([

            'message' =>
                'Đã xóa thuốc'
        ]);
    }
}
