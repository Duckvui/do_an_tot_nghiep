<?php
namespace App\Http\Controllers;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;

class PhieuThuChiCaController extends Controller
{
    /**
     * ======================================================
     * TẠO PHIẾU THU / CHI
     * ======================================================
     */

    public function taoPhiPhieu(Request $request)
    {
        $request->validate([

            'loai_phieu' =>
                'required',

            'so_tien' =>
                'required|numeric|min:1000',

            'ly_do' =>
                'required|string|max:255',
        ]);

        DB::beginTransaction();

        try {

            // ======================================================
            // USER
            // ======================================================

            $userId = Auth::id();

            if (!$userId) {

                return response()->json([

                    'success' => false,

                    'message' =>
                        'Chưa đăng nhập'
                ], 401);
            }

            // ======================================================
            // CA ĐANG MỞ
            // ======================================================

            $ca =
                DB::table('ca_lam_viec_tien_mat')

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
                        'Bạn chưa mở ca làm việc'
                ], 400);
            }

            // ======================================================
            // AUTO GẮN QUỸ
            // ======================================================

            if (!$ca->quy_id) {

                $quyMacDinh =
                    DB::table('quys')
                    ->first();

                if (!$quyMacDinh) {

                    return response()->json([

                        'success' => false,

                        'message' =>
                            'Chưa có quỹ hệ thống'
                    ], 400);
                }

                // UPDATE CA

                DB::table(
                    'ca_lam_viec_tien_mat'
                )

                ->where(
                    'id',
                    $ca->id
                )

                ->update([

                    'quy_id' =>
                        $quyMacDinh->id,

                    'tien_dau_ca' =>
                        $quyMacDinh
                        ->so_du_hien_tai,

                    'tien_ly_thuyet' =>
                        $quyMacDinh
                        ->so_du_hien_tai,

                    'updated_at' =>
                        now()
                ]);

                // LOAD LẠI CA

                $ca =
                    DB::table(
                        'ca_lam_viec_tien_mat'
                    )

                    ->where(
                        'id',
                        $ca->id
                    )

                    ->first();
            }

            // ======================================================
            // QUỸ
            // ======================================================

            $quy =
                DB::table('quys')

                ->where(
                    'id',
                    $ca->quy_id
                )

                ->first();

            if (!$quy) {

                return response()->json([

                    'success' => false,

                    'message' =>
                        'Không tìm thấy quỹ'
                ], 404);
            }

            // ======================================================
            // DỮ LIỆU
            // ======================================================

            $loaiPhieu =
                $request->input(
                    'loai_phieu'
                );

            $soTien =
                (float)$request->input(
                    'so_tien'
                );

            // ======================================================
            // TẠO PHIẾU
            // ======================================================

            $phieuId =
                DB::table(
                    'phieu_thu_chi_ca'
                )

                ->insertGetId([

                    'ca_id' =>
                        $ca->id,

                    'loai_phieu' =>
                        $loaiPhieu,

                    'so_tien' =>
                        $soTien,

                    'ly_do' =>
                        $request->input(
                            'ly_do'
                        ),

                    'created_at' =>
                        now(),

                    'updated_at' =>
                        now(),
                ]);

            // ======================================================
            // TÍNH TOÁN LẠI CA
            // ======================================================

            $moiTongThuMat =
                (float)$ca->tong_tien_mat_thu;

            $moiTongChiMat =
                (float)$ca->tong_tien_mat_chi;

            if (
                $loaiPhieu
                ===
                'thu_ngoai'
            ) {

                $moiTongThuMat +=
                    $soTien;

            } else {

                $moiTongChiMat +=
                    $soTien;
            }

            $moiTienLyThuyet =

                (float)$ca->tien_dau_ca

                +

                $moiTongThuMat

                -

                $moiTongChiMat;

            // ======================================================
            // KHÔNG CHO ÂM KÉT
            // ======================================================

            if (
                $moiTienLyThuyet < 0
            ) {

                DB::rollBack();

                return response()->json([

                    'success' => false,

                    'message' =>
                        'Tiền mặt trong két không đủ'
                ], 400);
            }

            // ======================================================
            // UPDATE CA
            // ======================================================

            DB::table(
                'ca_lam_viec_tien_mat'
            )

            ->where(
                'id',
                $ca->id
            )

            ->update([

                'tong_tien_mat_thu' =>
                    $moiTongThuMat,

                'tong_tien_mat_chi' =>
                    $moiTongChiMat,

                'tien_ly_thuyet' =>
                    $moiTienLyThuyet,

                'updated_at' =>
                    now()
            ]);

            // ======================================================
            // UPDATE QUỸ
            // ======================================================

            $soDuMoi =
                (float)$quy->so_du_hien_tai;

            if (
                $loaiPhieu
                ===
                'thu_ngoai'
            ) {

                $soDuMoi +=
                    $soTien;

            } else {

                $soDuMoi -=
                    $soTien;
            }

            // ======================================================
            // KHÔNG CHO ÂM QUỸ
            // ======================================================

            if ($soDuMoi < 0) {

                DB::rollBack();

                return response()->json([

                    'success' => false,

                    'message' =>
                        'Quỹ không đủ tiền'
                ], 400);
            }

            DB::table('quys')

                ->where(
                    'id',
                    $ca->quy_id
                )

                ->update([

                    'so_du_hien_tai' =>
                        $soDuMoi,

                    'updated_at' =>
                        now()
                ]);

            // ======================================================
            // LỊCH SỬ QUỸ
            // ======================================================

            DB::table(
                'giao_dich_quys'
            )

            ->insert([

                'quy_id' =>
                    $ca->quy_id,

                'tai_khoan_id' =>
                    $userId,

                'ca_lam_viec_id' =>
                    $ca->id,

                'loai' =>

                    $loaiPhieu
                    ===
                    'thu_ngoai'

                        ? 'Thu_ngoai'

                        : 'Chi_ngoai',

                'so_tien' =>
                    $soTien,

                'so_du_sau_giao_dich' =>
                        $soDuMoi,

                'noi_dung' =>
                    $request->input(
                        'ly_do'
                    ),

                'created_at' =>
                    now(),

                'updated_at' =>
                    now(),
            ]);

            DB::commit();

            return response()->json([

                'success' => true,

                'message' =>
                    'Tạo phiếu thành công'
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
     * ======================================================
     * DANH SÁCH PHIẾU
     * ======================================================
     */

    public function dsPhieuTrongCa()
    {
        try {

            $userId =
                Auth::id();

            $ca =
                DB::table(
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
                        'Không có ca đang mở'
                ], 400);
            }

            $dsPhieu =
                DB::table(
                    'phieu_thu_chi_ca'
                )

                ->where(
                    'ca_id',
                    $ca->id
                )

                ->orderBy(
                    'id',
                    'desc'
                )

                ->get();

            return response()->json([

                'success' => true,

                'data' =>
                    $dsPhieu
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