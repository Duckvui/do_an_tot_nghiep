<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\LichSuKhoThuoc;

class LichSuKhoThuocController extends Controller
{
    /**
     * =========================
     * DANH SÁCH
     * =========================
     */

    public function index()
    {
        try {

            $data =

                LichSuKhoThuoc::with([

                    'thuoc'
                ])

                ->latest()

                ->get()

                ->map(function ($item) {

                    return [

                        'id' =>

                            $item->id,

                        'thuoc_id' =>

                            $item->thuoc_id,

                        'ten_thuoc' =>

                            $item
                                ->thuoc
                                ?->ten_thuoc,

                        'trang_thai' =>

                            $item->trang_thai,

                        'so_luong' =>

                            $item->so_luong,

                        'gia_nhap' =>

                            $item->gia_nhap,

                        'gia_xuat' =>

                            $item->gia_xuat,

                        'ghi_chu' =>

                            $item->ghi_chu,

                        'created_at' =>

                            $item->created_at
                    ];
                });

            return response()->json([

                'success' => true,

                'data' => $data
            ]);

        } catch (\Throwable $e) {

            return response()->json([

                'success' => false,

                'message' =>
                    $e->getMessage()

            ], 500);
        }
    }

    /**
     * =========================
     * CHI TIẾT
     * =========================
     */

    public function show($id)
    {
        try {

            $item =

                LichSuKhoThuoc::with([

                    'thuoc'
                ])

                ->findOrFail($id);

            return response()->json([

                'success' => true,

                'data' => [

                    'id' =>

                        $item->id,

                    'thuoc_id' =>

                        $item->thuoc_id,

                    'ten_thuoc' =>

                        $item
                            ->thuoc
                            ?->ten_thuoc,

                    'trang_thai' =>

                        $item->trang_thai,

                    'so_luong' =>

                        $item->so_luong,

                    'gia_nhap' =>

                        $item->gia_nhap,

                    'gia_xuat' =>

                        $item->gia_xuat,

                    'ghi_chu' =>

                        $item->ghi_chu,

                    'created_at' =>

                        $item->created_at
                ]
            ]);

        } catch (\Throwable $e) {

            return response()->json([

                'success' => false,

                'message' =>
                    $e->getMessage()

            ], 500);
        }
    }

    /**
     * =========================
     * THÊM
     * =========================
     */

    public function store(Request $request)
    {
        try {

            $request->validate([

                'thuoc_id' =>

                    'required|exists:thuoc,id',

                'trang_thai' =>

                    'required',

                'so_luong' =>

                    'required|integer|min:1',

                'gia_nhap' =>

                    'nullable|numeric|min:0',

                'gia_xuat' =>

                    'nullable|numeric|min:0',
            ]);

            $item =

                LichSuKhoThuoc::create([

                    'thuoc_id' =>

                        $request->thuoc_id,

                    'trang_thai' =>

                        $request->trang_thai,

                    'so_luong' =>

                        $request->so_luong,

                    'gia_nhap' =>

                        $request->gia_nhap ?? 0,

                    'gia_xuat' =>

                        $request->gia_xuat ?? 0,

                    'ghi_chu' =>

                        $request->ghi_chu
                ]);

            return response()->json([

                'success' => true,

                'message' =>
                    'Thêm thành công',

                'data' => $item
            ]);

        } catch (\Throwable $e) {

            return response()->json([

                'success' => false,

                'message' =>
                    $e->getMessage()

            ], 500);
        }
    }

    /**
     * =========================
     * CẬP NHẬT
     * =========================
     */

    public function update(
        Request $request,
        $id
    ) {

        try {

            $item =

                LichSuKhoThuoc::findOrFail($id);

            $item->update([

                'thuoc_id' =>

                    $request->thuoc_id,

                'trang_thai' =>

                    $request->trang_thai,

                'so_luong' =>

                    $request->so_luong,

                'gia_nhap' =>

                    $request->gia_nhap ?? 0,

                'gia_xuat' =>

                    $request->gia_xuat ?? 0,

                'ghi_chu' =>

                    $request->ghi_chu
            ]);

            return response()->json([

                'success' => true,

                'message' =>
                    'Cập nhật thành công',

                'data' => $item
            ]);

        } catch (\Throwable $e) {

            return response()->json([

                'success' => false,

                'message' =>
                    $e->getMessage()

            ], 500);
        }
    }

    /**
     * =========================
     * XÓA
     * =========================
     */

    public function destroy($id)
    {
        try {

            $item =

                LichSuKhoThuoc::findOrFail($id);

            $item->delete();

            return response()->json([

                'success' => true,

                'message' =>
                    'Xóa thành công'
            ]);

        } catch (\Throwable $e) {

            return response()->json([

                'success' => false,

                'message' =>
                    $e->getMessage()

            ], 500);
        }
    }

    /**
     * =========================
     * THỐNG KÊ
     * =========================
     */

    public function thongKe()
    {
        try {

            $tongNhap =

                LichSuKhoThuoc::where(
                    'trang_thai',
                    'nhap_kho'
                )

                ->sum('so_luong');

            $tongTieuHao =

                LichSuKhoThuoc::where(
                    'trang_thai',
                    'tieu_hao'
                )

                ->sum('so_luong');

            $tongGiaNhap =

                LichSuKhoThuoc::sum(
                    'gia_nhap'
                );

            $tongGiaXuat =

                LichSuKhoThuoc::sum(
                    'gia_xuat'
                );

            return response()->json([

                'success' => true,

                'tong_nhap' =>

                    $tongNhap,

                'tong_tieu_hao' =>

                    $tongTieuHao,

                'tong_gia_nhap' =>

                    $tongGiaNhap,

                'tong_gia_xuat' =>

                    $tongGiaXuat
            ]);

        } catch (\Throwable $e) {

            return response()->json([

                'success' => false,

                'message' =>
                    $e->getMessage()

            ], 500);
        }
    }
}