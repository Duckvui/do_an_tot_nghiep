<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\ChiTietDonThuoc;

class ChiTietDonThuocController extends Controller
{
    /**
     * =========================
     * DANH SÁCH TIÊU HAO
     * =========================
     */

    public function index()
    {
        try {

            $data =

                ChiTietDonThuoc::with([

                    'thuoc',

                    'donThuoc'
                ])

                ->latest()

                ->get()

                ->map(function ($item) {

                    $gia =

                        $item
                            ->thuoc
                            ?->gia

                        ?? 0;

                    $soLuong =

                        $item->so_luong
                        ?? 0;

                    return [

                        'id' =>

                            $item->id,

                        'don_thuoc_id' =>

                            $item->don_thuoc_id,

                        'thuoc_id' =>

                            $item->thuoc_id,

                        'ten_thuoc' =>

                            $item
                                ->thuoc
                                ?->ten_thuoc,

                        'so_luong' =>

                            $soLuong,

                        'don_gia' =>

                            $gia,

                        'thanh_tien' =>

                            $gia
                            *
                            $soLuong,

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

                ChiTietDonThuoc::with([

                    'thuoc',

                    'donThuoc'
                ])

                ->findOrFail($id);

            $gia =

                $item
                    ->thuoc
                    ?->gia

                ?? 0;

            $soLuong =

                $item->so_luong
                ?? 0;

            return response()->json([

                'success' => true,

                'data' => [

                    'id' =>

                        $item->id,

                    'don_thuoc_id' =>

                        $item->don_thuoc_id,

                    'thuoc_id' =>

                        $item->thuoc_id,

                    'ten_thuoc' =>

                        $item
                            ->thuoc
                            ?->ten_thuoc,

                    'so_luong' =>

                        $soLuong,

                    'don_gia' =>

                        $gia,

                    'thanh_tien' =>

                        $gia
                        *
                        $soLuong,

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
     * XÓA
     * =========================
     */

    public function destroy($id)
    {
        try {

            $item =

                ChiTietDonThuoc::findOrFail($id);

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

            $tongSoLuong =

                ChiTietDonThuoc::sum(
                    'so_luong'
                );

            $tongTien =

                ChiTietDonThuoc::with('thuoc')

                ->get()

                ->sum(function ($item) {

                    return

                        (

                            $item
                                ->thuoc
                                ?->gia

                            ?? 0

                        )

                        *

                        (

                            $item->so_luong
                            ?? 0
                        );
                });

            return response()->json([

                'success' => true,

                'tong_so_luong' =>

                    $tongSoLuong,

                'tong_tien' =>

                    $tongTien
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