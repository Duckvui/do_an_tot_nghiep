<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ChiTietTieuHaoController extends Controller
{
    // ======================================================
    // DANH SÁCH CHI TIẾT TIÊU HAO
    // ======================================================

    public function index()
    {
        try {

            $data = DB::table(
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

            ->select(

                'chi_tiet_tieu_hao.id',

                'chi_tiet_tieu_hao.tieu_hao_id',

                'chi_tiet_tieu_hao.vat_tu_id',

                'chi_tiet_tieu_hao.so_luong',

                'chi_tiet_tieu_hao.don_gia_luc_xuat',

                'chi_tiet_tieu_hao.thanh_tien',

                'chi_tiet_tieu_hao.created_at',

                'vat_tu.ten_vat_tu',

                'vat_tu.don_vi_tinh',

                'vat_tu_tieu_hao.ngay_xuat'
            )

            ->orderBy(
                'chi_tiet_tieu_hao.created_at',
                'desc'
            )

            ->get();

            return response()->json(
                $data,
                200
            );

        } catch (\Exception $e) {

            return response()->json([

                'message' =>
                'Lỗi hệ thống',

                'error' =>
                $e->getMessage()

            ], 500);
        }
    }

    // ======================================================
    // THÊM CHI TIẾT TIÊU HAO
    // ======================================================

    public function store(
        Request $request
    ) {

        try {

            $id = DB::table(
                'chi_tiet_tieu_hao'
            )

            ->insertGetId([

                'tieu_hao_id' =>
                $request->tieu_hao_id,

                'vat_tu_id' =>
                $request->vat_tu_id,

                'so_luong' =>
                $request->so_luong,

                'don_gia_luc_xuat' =>
                $request->don_gia_luc_xuat,

                'thanh_tien' =>

                $request->so_luong
                * $request->don_gia_luc_xuat,

                'created_at' =>
                now(),

                'updated_at' =>
                now(),
            ]);

            return response()->json([

                'message' =>
                'Tạo chi tiết tiêu hao thành công',

                'id' => $id

            ], 201);

        } catch (\Exception $e) {

            return response()->json([

                'message' =>
                'Lỗi hệ thống',

                'error' =>
                $e->getMessage()

            ], 500);
        }
    }

    // ======================================================
    // XEM CHI TIẾT
    // ======================================================

    public function show($id)
    {
        try {

            $data = DB::table(
                'chi_tiet_tieu_hao'
            )

            ->where(
                'id',
                $id
            )

            ->first();

            if (!$data) {

                return response()->json([

                    'message' =>
                    'Không tìm thấy dữ liệu'

                ], 404);
            }

            return response()->json(
                $data,
                200
            );

        } catch (\Exception $e) {

            return response()->json([

                'message' =>
                'Lỗi hệ thống',

                'error' =>
                $e->getMessage()

            ], 500);
        }
    }

    // ======================================================
    // XÓA
    // ======================================================

    public function destroy($id)
    {
        try {

            DB::table(
                'chi_tiet_tieu_hao'
            )

            ->where(
                'id',
                $id
            )

            ->delete();

            return response()->json([

                'message' =>
                'Xóa thành công'

            ]);

        } catch (\Exception $e) {

            return response()->json([

                'message' =>
                'Lỗi hệ thống',

                'error' =>
                $e->getMessage()

            ], 500);
        }
    }
}