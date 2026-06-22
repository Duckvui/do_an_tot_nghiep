<?php

namespace App\Http\Controllers;

use Carbon\Carbon;
use Illuminate\Http\Request;
use App\Models\LichLamViec;
use App\Http\Controllers\Controller;

class LichLamViecController extends Controller
{
    // =========================
    // LẤY LỊCH
    // =========================

    public function index()
    {
        $data = LichLamViec::with([
            'taiKhoan',
            'caLamViec',
            'phong'
        ])
        ->orderBy('ngay_lam')
        ->get();

        return response()->json($data);
    }

    // =========================
    // PHÂN CÔNG HÀNG LOẠT
    // =========================

    public function assign(Request $request)
    {
        $request->validate([
            'tai_khoan_ids' => 'required|array',
            'ca_lam_viec_id' => 'required',
            'phong_id' => 'nullable',
            'ngay_bat_dau' => 'required|date',
            'ngay_ket_thuc' => 'required|date',
        ]);

        $start = Carbon::parse(
            $request->ngay_bat_dau
        );

        $end = Carbon::parse(
            $request->ngay_ket_thuc
        );

        while ($start <= $end) {

            foreach (
                $request->tai_khoan_ids
                as $taiKhoanId
            ) {

                LichLamViec::updateOrCreate(

                    [
                        'tai_khoan_id' =>
                            $taiKhoanId,

                        'ngay_lam' =>
                            $start
                            ->format('Y-m-d'),
                    ],

                    [
                        'ca_lam_viec_id' =>
                            $request
                            ->ca_lam_viec_id,

                        'phong_id' =>
                            $request
                            ->phong_id,

                        'trang_thai' =>
                            'Di_lam',

                        'ghi_chu' =>
                            $request
                            ->ghi_chu,
                    ]
                );
            }

            $start->addDay();
        }

        return response()->json([
            'message' =>
                'Phân công lịch thành công'
        ]);
    }

    // =========================
    // UPDATE 1 Ô
    // =========================

    public function updateCell(
        Request $request
    )
    {
        $request->validate([
            'tai_khoan_id' => 'required',
            'ngay_lam' => 'required',
            'ca_lam_viec_id' => 'required',
        ]);

        $lich = LichLamViec::updateOrCreate(

            [
                'tai_khoan_id' =>
                    $request->tai_khoan_id,

                'ngay_lam' =>
                    $request->ngay_lam,
            ],

            [
                'ca_lam_viec_id' =>
                    $request->ca_lam_viec_id,

                'phong_id' =>
                    $request->phong_id,

                'trang_thai' =>
                    'Di_lam',
            ]
        );

        return response()->json([
            'message' => 'Đã cập nhật',
            'data' => $lich
        ]);
    }

    // =========================
    // XÓA
    // =========================

    public function destroy($id)
    {
        $lich = LichLamViec::find($id);

        if (!$lich) {
            return response()->json([
                'message' =>
                    'Không tìm thấy'
            ], 404);
        }

        $lich->delete();

        return response()->json([
            'message' =>
                'Đã xóa lịch'
        ]);
    }
// =========================
// LẤY LỊCH THEO TÀI KHOẢN
// =========================

public function getByTaiKhoan($id)
{
    $data = LichLamViec::with([
        'taiKhoan',
        'caLamViec',
        'phong'
    ])
    ->where('tai_khoan_id', $id)
    ->orderBy('ngay_lam')
    ->get();

    return response()->json($data);
}
}