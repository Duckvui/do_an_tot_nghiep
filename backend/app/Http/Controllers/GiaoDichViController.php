<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use App\Models\ViTien;
use App\Models\GiaoDichVi;

class GiaoDichViController extends Controller
{
    // =========================
    // TẠO GIAO DỊCH NẠP TIỀN
    // =========================
    public function taoNapTien(
        Request $request
    ) {

        $request->validate([

            'so_tien' =>
            'required|numeric|min:1000',
        ]);

        $taiKhoan =Auth::user();

        // TÌM VÍ
        $vi =
            ViTien::firstOrCreate(

                [
                    'tai_khoan_id' =>
                    $taiKhoan->id
                ],

                [
                    'so_du' => 0
                ]
            );

        // TẠO MÃ GD
        $maGiaoDich =
            'NAP' .
            time() .
            rand(100, 999);

        // TẠO GIAO DỊCH
        $giaoDich =
            GiaoDichVi::create([

                'vi_tien_id' =>
                $vi->id,

                'so_tien' =>
                $request->so_tien,

                'loai' =>
                'nap',

                'trang_thai' =>
                'cho_xac_nhan',

                'ma_giao_dich' =>
                $maGiaoDich,

                'cong_thanh_toan' =>
                'BANKING',

                'noi_dung' =>
                'Nạp tiền vào ví',
            ]);

        return response()->json([

            'success' => true,

            'message' =>
            'Tạo giao dịch thành công',

            'data' => [

                'giao_dich_id' =>
                $giaoDich->id,

                'ma_giao_dich' =>
                $maGiaoDich,

                'so_tien' =>
                $request->so_tien,

                'qr_url' =>

                "https://img.vietqr.io/image/MB-0947137362-compact2.png"

                . "?amount="
                . $request->so_tien

                . "&addInfo="
                . $maGiaoDich

                . "&accountName=NHA%20KHOA%20ADR",
            ]
        ]);
    }

    // =========================
    // USER BẤM ĐÃ CHUYỂN KHOẢN
    // =========================
    public function daChuyenKhoan(
        $id
    ) {

        $giaoDich =
            GiaoDichVi::find($id);

        if (!$giaoDich) {

            return response()->json([

                'success' => false,

                'message' =>
                'Không tìm thấy giao dịch'
            ], 404);
        }

        if (
            $giaoDich->trang_thai
            != 'cho_xac_nhan'
        ) {

            return response()->json([

                'success' => false,

                'message' =>
                'Giao dịch đã xử lý'
            ]);
        }

        return response()->json([

            'success' => true,

            'message' =>
            'Đã gửi yêu cầu xác nhận'
        ]);
    }

    // =========================
    // CALLBACK XÁC NHẬN
    // =========================
    public function xacNhanThanhToan(
        $id
    ) {

        DB::beginTransaction();

        try {

            $giaoDich =
                GiaoDichVi::find($id);

            if (!$giaoDich) {

                return response()->json([

                    'success' => false,

                    'message' =>
                    'Không tìm thấy giao dịch'
                ], 404);
            }

            // CHẶN CỘNG TIỀN 2 LẦN
            if (
                $giaoDich->trang_thai
                !== 'cho_xac_nhan'
            ) {

                return response()->json([

                    'success' => false,

                    'message' =>
                    'Giao dịch đã xác nhận'
                ]);
            }

            // UPDATE TRẠNG THÁI
            $giaoDich->update([

                'trang_thai' =>
                'thanh_cong'
            ]);

            // CỘNG VÍ
            $vi =
                ViTien::find(
                    $giaoDich->vi_tien_id
                );

            $vi->increment(
                'so_du',
                $giaoDich->so_tien
            );

            DB::commit();

            return response()->json([

                'success' => true,

                'message' =>
                'Thanh toán thành công'
            ]);
        }

        catch (\Exception $e) {

            DB::rollBack();

            return response()->json([

                'success' => false,

                'message' =>
                $e->getMessage()
            ], 500);
        }
    }

    // =========================
    // LỊCH SỬ GIAO DỊCH
    // =========================
    public function lichSu()
    {
        $taiKhoan = Auth::user();

        $vi =
            ViTien::where(
                'tai_khoan_id',
                $taiKhoan->id
            )->first();

        if (!$vi) {

            return response()->json([]);
        }

        $data =
            GiaoDichVi::where(
                'vi_tien_id',
                $vi->id
            )

            ->latest()

            ->get();

        return response()->json($data);
    }

    // =========================
    // THÔNG TIN VÍ
    // =========================
    public function thongTinVi()
    {
        $taiKhoan = Auth::user();

        $vi =
            ViTien::firstOrCreate(

                [
                    'tai_khoan_id' =>
                    $taiKhoan->id
                ],

                [
                    'so_du' => 0
                ]
            );

        return response()->json($vi);
    }
    public function adminDanhSachGiaoDich()
{
    $data =

    GiaoDichVi::with([
        'viTien.taiKhoan'
    ])

    ->latest()

    ->get();

    return response()->json([

        'success' => true,

        'data' => $data
    ]);
}

public function huyGiaoDich(
    $id
) {
    DB::beginTransaction();

    try {

        $giaoDich =
            GiaoDichVi::find($id);

        if (!$giaoDich) {

            return response()->json([

                'success' => false,

                'message' =>
                'Không tìm thấy giao dịch'
            ], 404);
        }

        if (
            $giaoDich->trang_thai
            !== 'cho_xac_nhan'
        ) {

            return response()->json([

                'success' => false,

                'message' =>
                'Giao dịch đã xử lý'
            ], 400);
        }

        $giaoDich->update([

            'trang_thai' =>
            'that_bai',

            'noi_dung' =>
            $giaoDich->noi_dung
            ? $giaoDich->noi_dung . ' - Không duyệt'
            : 'Không duyệt giao dịch ví',
        ]);

        DB::commit();

        return response()->json([

            'success' => true,

            'message' =>
            'Đã hủy giao dịch'
        ]);

    } catch (\Exception $e) {

        DB::rollBack();

        return response()->json([

            'success' => false,

            'message' =>
            $e->getMessage()
        ], 500);
    }
}
public function thanhToan(
    Request $request
)
{
    try {

        $user =
        Auth::user();

        $vi = ViTien::where(
            'tai_khoan_id',
            $user->id
        )->first();

        if (!$vi) {

            return response()->json([

                'success' => false,

                'message' => 'Không tìm thấy ví'
            ]);
        }

        $soTien =
        $request->so_tien;

        // CHECK SỐ DƯ
        if ($vi->so_du < $soTien) {

            return response()->json([

                'success' => false,

                'message' => 'Số dư không đủ'
            ]);
        }

        // =========================
        // TRỪ TIỀN
        // =========================
        $vi->so_du -= $soTien;

        $vi->save();

        // =========================
        // TẠO GIAO DỊCH
        // =========================
        GiaoDichVi::create([

            'vi_tien_id' =>
            $vi->id,

            'so_tien' =>
            $soTien,

            'loai' =>
            'thanh_toan',

            'trang_thai' =>
            'thanh_cong',

            'ma_giao_dich' =>
            'TT' . time(),

            'cong_thanh_toan' =>
            'WALLET',

            'noi_dung' =>
            'Thanh toán đặt lịch',
        ]);

        return response()->json([

            'success' => true,

            'message' => 'Thanh toán thành công',

            'so_du_moi' =>
            $vi->so_du
        ]);

    } catch (\Exception $e) {

        return response()->json([

            'success' => false,

            'message' => $e->getMessage()
        ]);
    }
}
}
