<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class VatTuNhapController extends Controller
{
    // ======================================================
    // DANH SÁCH LỊCH SỬ NHẬP
    // ======================================================

    public function index()
    {
        try {

            $data = DB::table('vat_tu_nhap')

                ->join(
                    'vat_tu',
                    'vat_tu_nhap.vat_tu_id',
                    '=',
                    'vat_tu.id'
                )

                ->select(

                    'vat_tu_nhap.*',

                    'vat_tu.ten_vat_tu',

                    'vat_tu.don_vi_tinh'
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
    // NHẬP KHO
    // ======================================================

    public function store(Request $request)
    {
        try {

            return DB::transaction(

                function () use ($request) {

                    // =========================
                    // CHECK VẬT TƯ
                    // =========================

                    $vatTu = DB::table('vat_tu')

                        ->where(
                            'id',
                            $request->vat_tu_id
                        )

                        ->first();

                    if (!$vatTu) {

                        return response()->json([

                            'message' =>
                            'Vật tư không tồn tại'

                        ], 404);
                    }

                    // =========================
                    // CỘNG TỒN KHO
                    // =========================

                    DB::table('vat_tu')

                        ->where(
                            'id',
                            $request->vat_tu_id
                        )

                        ->increment(

                            'so_luong_ton',

                            $request->so_luong_nhap
                        );

                    // =========================
                    // LƯU LỊCH SỬ NHẬP
                    // =========================

                    DB::table('vat_tu_nhap')

                        ->insert([

                            'vat_tu_id' =>

                            $request->vat_tu_id,

                            'so_luong_nhap' =>

                            $request->so_luong_nhap,

                            'gia_nhap' =>

                            $request->gia_nhap,

                            'trang_thai' =>
                            'nhập',

                            'ghi_chu' =>

                            $request->ghi_chu,

                            'created_at' =>
                            now(),

                            'updated_at' =>
                            now(),
                        ]);

                    return response()->json([

                        'message' =>
                        'Nhập kho thành công'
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
}