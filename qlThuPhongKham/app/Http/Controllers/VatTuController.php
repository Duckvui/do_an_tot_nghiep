<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class VatTuController extends Controller
{
    // ======================================================
    // DANH SÁCH VẬT TƯ ĐANG HOẠT ĐỘNG
    // ======================================================

    public function index()
    {
        try {

            $data = DB::table('vat_tu')

                ->where(
                    'trang_thai',
                    1
                )

                ->latest()

                ->get();

            return response()->json(
                $data,
                200
            );

        } catch (\Exception $e) {

            return response()->json([

                'error' =>
                $e->getMessage()

            ], 500);
        }
    }

    // ======================================================
    // DANH SÁCH VẬT TƯ ĐÃ NGỪNG DÙNG
    // ======================================================

    public function trash()
    {
        try {

            $data = DB::table('vat_tu')

                ->where(
                    'trang_thai',
                    0
                )

                ->latest()

                ->get();

            return response()->json(
                $data,
                200
            );

        } catch (\Exception $e) {

            return response()->json([

                'error' =>
                $e->getMessage()

            ], 500);
        }
    }

    // ======================================================
    // XUẤT KHO
    // ======================================================

    public function xuatKho(
        Request $request
    ) {

        $vatTuId =
            $request->input(
                'vat_tu_id'
            );

        $soLuongXuat =
            $request->input(
                'so_luong'
            );

        $phongId =
            $request->input(
                'phong_id'
            );

        try {

            return DB::transaction(

                function () use (

                    $vatTuId,
                    $soLuongXuat,
                    $phongId

                ) {

                    // =========================
                    // CHECK VẬT TƯ
                    // =========================

                    $vatTu = DB::table(
                        'vat_tu'
                    )

                    ->where(
                        'id',
                        $vatTuId
                    )

                    ->first();

                    // =========================
                    // KHÔNG TỒN TẠI
                    // =========================

                    if (!$vatTu) {

                        return response()->json([

                            'message' =>
                            'Vật tư không tồn tại'

                        ], 400);
                    }

                    // =========================
                    // ĐÃ NGỪNG SỬ DỤNG
                    // =========================

                    if (
                        $vatTu->trang_thai == 0
                    ) {

                        return response()->json([

                            'message' =>
                            'Vật tư đã ngừng sử dụng'

                        ], 400);
                    }

                    // =========================
                    // KHÔNG ĐỦ TỒN KHO
                    // =========================

                    if (

                        $vatTu->so_luong_ton
                        < $soLuongXuat

                    ) {

                        return response()->json([

                            'message' =>
                            'Số lượng tồn không đủ'

                        ], 400);
                    }

                    // =========================
                    // TẠO PHIẾU XUẤT
                    // =========================

                    $tieuHaoId =

                        DB::table(
                            'vat_tu_tieu_hao'
                        )

                        ->insertGetId([

                            'phong_id' =>
                            $phongId,

                            'tong_chi_phi_tieu_hao' =>

                            $soLuongXuat
                            * $vatTu->gia_von_nhap,

                            'ngay_xuat' =>
                            now(),

                            'created_at' =>
                            now(),

                            'updated_at' =>
                            now(),
                        ]);

                    // =========================
                    // TRỪ KHO
                    // =========================

                    DB::table('vat_tu')

                        ->where(
                            'id',
                            $vatTuId
                        )

                        ->decrement(

                            'so_luong_ton',

                            $soLuongXuat
                        );

                    // =========================
                    // CHI TIẾT TIÊU HAO
                    // =========================

                    DB::table(
                        'chi_tiet_tieu_hao'
                    )

                    ->insert([

                        'tieu_hao_id' =>
                        $tieuHaoId,

                        'vat_tu_id' =>
                        $vatTuId,

                        'so_luong' =>
                        $soLuongXuat,

                        'don_gia_luc_xuat' =>

                        $vatTu->gia_von_nhap,

                        'thanh_tien' =>

                        $soLuongXuat
                        * $vatTu->gia_von_nhap,

                        'created_at' =>
                        now(),

                        'updated_at' =>
                        now(),
                    ]);

                    return response()->json([

                        'message' =>
                        'Xuất kho cho phòng thành công'

                    ], 200);
                }
            );

        } catch (\Exception $e) {

            return response()->json([

                'error' =>
                'Lỗi: '
                . $e->getMessage()

            ], 500);
        }
    }

    // ======================================================
    // LỊCH SỬ XUẤT KHO
    // ======================================================

    public function getLichSu()
    {
        try {

            $history =

                DB::table(
                    'chi_tiet_tieu_hao'
                )

                ->join(

                    'vat_tu',

                    'chi_tiet_tieu_hao.vat_tu_id',

                    '=',

                    'vat_tu.id'
                )

                ->join(

                    'vat_tu_tieu_hao',

                    'chi_tiet_tieu_hao.tieu_hao_id',

                    '=',

                    'vat_tu_tieu_hao.id'
                )

                ->join(

                    'phong_khams',

                    'vat_tu_tieu_hao.phong_id',

                    '=',

                    'phong_khams.id'
                )

                ->select(

                    'chi_tiet_tieu_hao.id as chi_tiet_id',

                    'chi_tiet_tieu_hao.so_luong',

                    'chi_tiet_tieu_hao.thanh_tien',

                    'vat_tu.ten_vat_tu',

                    'vat_tu.don_vi_tinh',

                    'phong_khams.ten_phong',

                    'vat_tu_tieu_hao.ngay_xuat'
                )

                ->orderBy(

                    'vat_tu_tieu_hao.ngay_xuat',

                    'desc'
                )

                ->get();

            return response()->json(
                $history,
                200
            );

        } catch (\Exception $e) {

            return response()->json([

                'message' =>
                'Lỗi hệ thống',

                'error_detail' =>
                $e->getMessage()

            ], 500);
        }
    }

    // ======================================================
    // THÊM VẬT TƯ
    // ======================================================

    // ======================================================
// THÊM VẬT TƯ
// ======================================================

public function store(
    Request $request
) {

    try {

        return DB::transaction(

            function () use ($request) {

                // =========================
                // THÊM VẬT TƯ
                // =========================

                $id = DB::table('vat_tu')

                    ->insertGetId([

                        'ten_vat_tu' =>
                        $request->ten_vat_tu,

                        'don_vi_tinh' =>
                        $request->don_vi_tinh,

                        'so_luong_ton' =>
                        $request->so_luong_ton,

                        'gia_von_nhap' =>
                        $request->gia_von_nhap,

                        'trang_thai' => 1,

                        'created_at' =>
                        now(),

                        'updated_at' =>
                        now(),
                    ]);

                // =========================
                // TẠO LỊCH SỬ NHẬP
                // =========================

                DB::table('vat_tu_nhap')

                    ->insert([

                        'vat_tu_id' =>
                        $id,

                        'so_luong_nhap' =>
                        $request->so_luong_ton,

                        'gia_nhap' =>
                        $request->gia_von_nhap,

                        'trang_thai' =>
                        'nhập',

                        'ghi_chu' =>

                        $request->ghi_chu
                        ?? 'Nhập vật tư mới',

                        'created_at' =>
                        now(),

                        'updated_at' =>
                        now(),
                    ]);

                return response()->json([

                    'message' =>
                    'Thêm vật tư thành công',

                    'id' => $id
                ]);
            }
        );

    } catch (\Exception $e) {

        return response()->json([

            'error' =>
            $e->getMessage()

        ], 500);
    }
}

    // ======================================================
    // CẬP NHẬT
    // ======================================================

    public function update(
        Request $request,
        $id
    ) {

        DB::table('vat_tu')

            ->where(
                'id',
                $id
            )

            ->update([

                'ten_vat_tu' =>
                $request->ten_vat_tu,

                'don_vi_tinh' =>
                $request->don_vi_tinh,

                'so_luong_ton' =>
                $request->so_luong_ton,

                'gia_von_nhap' =>
                $request->gia_von_nhap,

                'updated_at' =>
                now(),
            ]);

        return response()->json([

            'message' =>
            'Cập nhật thành công'
        ]);
    }

    // ======================================================
    // NGỪNG SỬ DỤNG
    // ======================================================

    public function destroy($id)
    {
        DB::table('vat_tu')

            ->where(
                'id',
                $id
            )

            ->update([

                'trang_thai' => 0,

                'updated_at' =>
                now()
            ]);

        return response()->json([

            'message' =>
            'Đã ngừng sử dụng vật tư'
        ]);
    }

    // ======================================================
    // KHÔI PHỤC
    // ======================================================

    public function restore($id)
    {
        DB::table('vat_tu')

            ->where(
                'id',
                $id
            )

            ->update([

                'trang_thai' => 1,

                'updated_at' =>
                now()
            ]);

        return response()->json([

            'message' =>
            'Đã khôi phục vật tư'
        ]);
    }
}