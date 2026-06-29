<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;
use Illuminate\Support\Facades\Auth;

class CaLamViecTienMatController extends Controller
{
    /**
     * DANH SÁCH QUỸ
     */
    public function index()
    {
        try {

            $data = DB::table('quys')
                ->where(
                    'trang_thai',
                    'Hoat_dong'
                )
                ->get();

            return response()->json($data);

        } catch (\Throwable $e) {

            return response()->json([
                'success' => false,
                'message' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * LẤY THÔNG TIN CA HIỆN TẠI
     */
    public function caHienTai()
    {
        try {

            $userId = Auth::id() ?? 5;

            $ca = DB::table(
                'ca_lam_viec_tien_mat'
            )
            ->leftJoin(
                'quys',
                'ca_lam_viec_tien_mat.quy_id',
                '=',
                'quys.id'
            )
            ->where(
                'tai_khoan_id',
                $userId
            )
            ->where(
                'trang_thai',
                'dang_mo'
            )
            ->select(
                'ca_lam_viec_tien_mat.*',
                'quys.ten_quy'
            )
            ->first();

            if (!$ca) {

                return response()->json([
                    'success' => true,
                    'dang_trong_ca' => false,
                    'message' =>
                        'Bạn hiện không ở trong ca làm việc nào.'
                ]);
            }

            return response()->json([
                'success' => true,
                'dang_trong_ca' => true,
                'data' => $ca
            ]);

        } catch (\Throwable $e) {

            return response()->json([
                'success' => false,
                'message' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * MỞ CA
     */
    public function moCa(Request $request)
    {
        $request->validate([

            'quy_id' =>
                'required|exists:quys,id',

            'tien_dau_ca' =>
                'required|numeric|min:0',

            'ghi_chu' =>
                'nullable|string|max:255'
        ]);

        try {

            $userId = Auth::id() ?? 5;

            // =========================
            // KIỂM TRA CA CŨ
            // =========================

            $caCu = DB::table(
                'ca_lam_viec_tien_mat'
            )
            ->where(
                'tai_khoan_id',
                $userId
            )
            ->where(
                'trang_thai',
                'dang_mo'
            )
            ->first();

            if ($caCu) {

                return response()->json([
                    'success' => false,
                    'message' =>
                        'Bạn đang có một ca chưa chốt.'
                ], 400);
            }

            // =========================
            // ĐIỂM DANH
            // =========================

            $diemDanh = DB::table(
                'diem_danh'
            )
            ->where(
                'tai_khoan_id',
                $userId
            )
            ->where(
                'ngay',
                Carbon::now()->toDateString()
            )
            ->first();

            $tienDauCa =
                (float)$request
                ->tien_dau_ca;

            // =========================
            // TẠO CA
            // =========================

            $id = DB::table(
                'ca_lam_viec_tien_mat'
            )->insertGetId([

                'tai_khoan_id' =>
                    $userId,

                'diem_danh_id' =>
                    $diemDanh?->id ?? null,

                'quy_id' =>
                    $request->quy_id,

                'trang_thai' =>
                    'dang_mo',

                'thoi_diem_mo' =>
                    Carbon::now(),

                'tien_dau_ca' =>
                    $tienDauCa,

                'tong_tien_mat_thu' =>
                    0,

                'tong_tien_mat_chi' =>
                    0,

                'tien_ly_thuyet' =>
                    $tienDauCa,

                'ghi_chu' =>
                    $request->ghi_chu,

                'created_at' =>
                    now(),

                'updated_at' =>
                    now(),
            ]);

            $caMoi = DB::table(
                'ca_lam_viec_tien_mat'
            )
            ->leftJoin(
                'quys',
                'ca_lam_viec_tien_mat.quy_id',
                '=',
                'quys.id'
            )
            ->where(
                'ca_lam_viec_tien_mat.id',
                $id
            )
            ->select(
                'ca_lam_viec_tien_mat.*',
                'quys.ten_quy'
            )
            ->first();

            return response()->json([

                'success' => true,

                'message' =>
                    'Mở ca thành công',

                'data' => $caMoi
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
     * CHỐT CA
     */
    public function chotCa(Request $request)
    {
        $request->validate([

            'tien_thuc_te' =>
                'required|numeric|min:0',

            'ghi_chu' =>
                'nullable|string|max:255'
        ]);

        try {

            $userId = Auth::id() ?? 5;

            $ca = DB::table(
                'ca_lam_viec_tien_mat'
            )
            ->where(
                'tai_khoan_id',
                $userId
            )
            ->where(
                'trang_thai',
                'dang_mo'
            )
            ->first();

            if (!$ca) {

                return response()->json([

                    'success' => false,

                    'message' =>
                        'Không có ca đang mở.'
                ], 404);
            }

            $tienThucTe =
                (float)$request
                ->tien_thuc_te;

            $tienLyThuyet =
                (float)$ca
                ->tien_ly_thuyet;

            $chenhLech =
                $tienThucTe
                - $tienLyThuyet;

            DB::table(
                'ca_lam_viec_tien_mat'
            )
            ->where(
                'id',
                $ca->id
            )
            ->update([

                'trang_thai' =>
                    'da_chot',

                'thoi_diem_chot' =>
                    Carbon::now(),

                'tien_thuc_te' =>
                    $tienThucTe,

                'chenh_lech' =>
                    $chenhLech,

                'ghi_chu' =>
                    $request->ghi_chu
                    ?? $ca->ghi_chu,

                'updated_at' =>
                    now(),
            ]);

            $caDaChot = DB::table(
                'ca_lam_viec_tien_mat'
            )->find($ca->id);

            return response()->json([

                'success' => true,

                'message' =>
                    'Chốt ca thành công',

                'data' => $caDaChot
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
     * LỊCH SỬ CA
     */
    public function lichSuCa()
    {
        try {

            $lichSu = DB::table(
                'ca_lam_viec_tien_mat'
            )
            ->leftJoin(
                'nhan_su',
                'ca_lam_viec_tien_mat.tai_khoan_id',
                '=',
                'nhan_su.tai_khoan_id'
            )
            ->leftJoin(
                'quys',
                'ca_lam_viec_tien_mat.quy_id',
                '=',
                'quys.id'
            )
            ->select(

                'ca_lam_viec_tien_mat.*',

                'nhan_su.ho_ten as ten_nhan_vien',

                'quys.ten_quy'
            )
            ->orderBy(
                'ca_lam_viec_tien_mat.id',
                'desc'
            )
            ->get();

            return response()->json([

                'success' => true,

                'data' => $lichSu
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
