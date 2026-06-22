<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;

class GiaoDichQuyController extends Controller
{
    /**
     * LỊCH SỬ GIAO DỊCH
     */
    public function index()
    {
        try {

            $data = DB::table(
                'giao_dich_quys'
            )
            ->leftJoin(
                'quys',
                'giao_dich_quys.quy_id',
                '=',
                'quys.id'
            )
            ->leftJoin(
                'nhan_su',
                'giao_dich_quys.tai_khoan_id',
                '=',
                'nhan_su.tai_khoan_id'
            )
            ->select(

                'giao_dich_quys.*',

                'quys.ten_quy',

                'nhan_su.ho_ten'
            )
            ->latest()
            ->get();

            return response()->json($data);

        } catch (\Throwable $e) {

            return response()->json([

                'success' => false,

                'message' =>
                    $e->getMessage()

            ], 500);
        }
    }

    /**
     * NẠP QUỸ
     */
    public function napQuy(Request $request)
    {
        $request->validate([

            'quy_id' =>
                'required|exists:quys,id',

            'so_tien' =>
                'required|numeric|min:1',

            'noi_dung' =>
                'nullable|string'
        ]);

        try {

            DB::beginTransaction();

            $userId = Auth::id() ?? 1;

            $quy = DB::table('quys')
                ->where(
                    'id',
                    $request->quy_id
                )
                ->lockForUpdate()
                ->first();

            $soDuMoi =
                $quy->so_du_hien_tai
                + $request->so_tien;

            // UPDATE QUỸ

            DB::table('quys')
                ->where(
                    'id',
                    $request->quy_id
                )
                ->update([

                    'so_du_hien_tai' =>
                        $soDuMoi,

                    'updated_at' =>
                        now()
                ]);

            // LỊCH SỬ

            DB::table(
                'giao_dich_quys'
            )->insert([

                'quy_id' =>
                    $request->quy_id,

                'tai_khoan_id' =>
                    $userId,

                'loai' =>
                    'Nap_quy',

                'so_tien' =>
                    $request->so_tien,

                'so_du_sau_giao_dich' =>
                    $soDuMoi,

                'noi_dung' =>
                    $request->noi_dung,

                'created_at' =>
                    now(),

                'updated_at' =>
                    now(),
            ]);

            DB::commit();

            return response()->json([

                'success' => true,

                'message' =>
                    'Nạp quỹ thành công'
            ]);

        } catch (\Throwable $e) {

            DB::rollBack();

            return response()->json([

                'success' => false,

                'message' =>
                    $e->getMessage()

            ], 500);
        }
    }

    /**
     * RÚT QUỸ
     */
    public function rutQuy(Request $request)
    {
        $request->validate([

            'quy_id' =>
                'required|exists:quys,id',

            'so_tien' =>
                'required|numeric|min:1',

            'noi_dung' =>
                'nullable|string'
        ]);

        try {

            DB::beginTransaction();

            $userId = Auth::id() ?? 1;

            $quy = DB::table('quys')
                ->where(
                    'id',
                    $request->quy_id
                )
                ->lockForUpdate()
                ->first();

            if (
                $quy->so_du_hien_tai
                < $request->so_tien
            ) {

                return response()->json([

                    'success' => false,

                    'message' =>
                        'Quỹ không đủ tiền'
                ], 400);
            }

            $soDuMoi =
                $quy->so_du_hien_tai
                - $request->so_tien;

            // UPDATE QUỸ

            DB::table('quys')
                ->where(
                    'id',
                    $request->quy_id
                )
                ->update([

                    'so_du_hien_tai' =>
                        $soDuMoi,

                    'updated_at' =>
                        now()
                ]);

            // LỊCH SỬ

            DB::table(
                'giao_dich_quys'
            )->insert([

                'quy_id' =>
                    $request->quy_id,

                'tai_khoan_id' =>
                    $userId,

                'loai' =>
                    'Rut_quy',

                'so_tien' =>
                    $request->so_tien,

                'so_du_sau_giao_dich' =>
                    $soDuMoi,

                'noi_dung' =>
                    $request->noi_dung,

                'created_at' =>
                    now(),

                'updated_at' =>
                    now(),
            ]);

            DB::commit();

            return response()->json([

                'success' => true,

                'message' =>
                    'Rút quỹ thành công'
            ]);

        } catch (\Throwable $e) {

            DB::rollBack();

            return response()->json([

                'success' => false,

                'message' =>
                    $e->getMessage()

            ], 500);
        }
    }
}
