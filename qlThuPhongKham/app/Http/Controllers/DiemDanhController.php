<?php

namespace App\Http\Controllers;

use Carbon\Carbon;
use Illuminate\Http\Request;
use App\Models\DiemDanh;
use Illuminate\Support\Facades\Auth;
use App\Models\CaLamViecTienMat;
use App\Models\Quy;
class DiemDanhController extends Controller
{
    // =========================
    // LIST
    // =========================

    public function index()
    {
        return response()->json(

            DiemDanh::with(
                'taiKhoan'
            )->latest()->get()
        );
    }

    // =========================
    // CHECK IN
    // =========================

public function checkIn(Request $request)
{
    $taiKhoan = Auth::user();

    $taiKhoanId = $taiKhoan->id;

    $today = Carbon::today();

    $now = Carbon::now();

    // =========================
    // ĐIỂM DANH
    // =========================

    $diemDanh = DiemDanh::firstOrCreate(

        [
            'tai_khoan_id' => $taiKhoanId,
            'ngay' => $today
        ],

        [
            'gio_vao' => $now->format('H:i:s'),
            'trang_thai' => 'Co_mat',
        ]
    );

    // =========================
    // CHỈ ADMIN / THU NGÂN
    // MỚI TỰ ĐỘNG MỞ CA
    // =========================

    if (in_array($taiKhoan->vai_tro_id, [1, 5])){

        $quy = Quy::first();

        if (!$quy) {

            return response()->json([
                'message' => 'Chưa có quỹ hệ thống'
            ], 400);
        }

        $caDangMo = CaLamViecTienMat::where(
            'tai_khoan_id',
            $taiKhoanId
        )
        ->where('trang_thai', 'dang_mo')
        ->first();

        if (!$caDangMo) {
    CaLamViecTienMat::create([
        'tai_khoan_id' => $taiKhoanId,
        'diem_danh_id' => $diemDanh->id,
        'quys_id'      => $quy->id, // Truyền ID của quỹ vào đây
        'trang_thai'   => 'dang_mo',
        'thoi_diem_mo' => now(),
        'tien_dau_ca'  => $quy->so_du_hien_tai,
    ]);
}
    }

    return response()->json([

        'message' => 'Check in thành công',

        'data' => $diemDanh
    ]);
}

    // =========================
    // CHECK OUT
    // =========================

public function checkOut()
{
    $taiKhoan = Auth::user();

    $taiKhoanId = $taiKhoan->id;

    $today = Carbon::today();

    // =========================
    // CHECK OUT
    // =========================

    $diemDanh = DiemDanh::where('tai_khoan_id', $taiKhoanId)
        ->where('ngay', $today)
        ->first();

    if (!$diemDanh) {

        return response()->json([
            'message' => 'Chưa check in'
        ], 404);
    }

    $diemDanh->update([
        'gio_ra' => now()->format('H:i:s'),
    ]);

    // =========================
    // CHỈ ADMIN / THU NGÂN
    // MỚI TỰ ĐỘNG ĐÓNG QUẦY
    // =========================

    if (in_array($taiKhoan->vai_tro, ['admin', 'thu_ngan'])) {

        $caDangMo = CaLamViecTienMat::where(
            'tai_khoan_id',
            $taiKhoanId
        )
        ->where('trang_thai', 'dang_mo')
        ->first();

        if ($caDangMo) {

            $caDangMo->update([

                'trang_thai'     => 'da_chot',

                'thoi_diem_chot' => now(),

                'ghi_chu' => 'Tự động chốt ca khi check out',
            ]);
        }
    }

    return response()->json([
        'message' => 'Check out thành công'
    ]);
}

    // =========================
    // ADMIN ĐIỂM DANH
    // =========================

    public function adminUpdate(
        Request $request,
        $id
    )
    {
        $request->validate([

            'trang_thai' =>
                'required',
        ]);

        $diemDanh =
            DiemDanh::find($id);

        if (!$diemDanh) {

            return response()->json([
                'message' =>
                    'Không tìm thấy'
            ], 404);
        }

        $diemDanh->update([

            'trang_thai' =>
                $request
                ->trang_thai,
        ]);

        return response()->json([

            'message' =>
                'Cập nhật thành công',

            'data' =>
                $diemDanh
        ]);
        }
            public function getCaDangMo()
        {
            $ca = CaLamViecTienMat::where('tai_khoan_id', Auth::id())
                                ->where('trang_thai', 'dang_mo')
                                ->first();
                                
            return response()->json($ca);
        }

// =========================
// THỐNG KÊ THEO THÁNG
// =========================

public function thongKeTheoThang(Request $request)
{
    $taiKhoanId = Auth::id();

    $thang = $request->thang ?? now()->month;
    $nam   = $request->nam ?? now()->year;

    $data = DiemDanh::where('tai_khoan_id', $taiKhoanId)
        ->whereMonth('ngay', $thang)
        ->whereYear('ngay', $nam)
        ->get()
        ->map(function ($item) {

            $soGio = 0;

            if ($item->gio_vao && $item->gio_ra) {

                $vao = Carbon::parse($item->gio_vao);
                $ra  = Carbon::parse($item->gio_ra);

                $soGio = round(
                    $vao->diffInMinutes($ra) / 60,
                    2
                );
            }

            return [
                'ngay'      => $item->ngay,
                'gio_vao'   => $item->gio_vao,
                'gio_ra'    => $item->gio_ra,
                'so_gio'    => $soGio,
                'trang_thai'=> $item->trang_thai,
            ];
        });

    $tongGio = $data->sum('so_gio');

    return response()->json([
        'thang'     => $thang,
        'nam'       => $nam,
        'tong_gio'  => round($tongGio, 2),
        'data'      => $data,
    ]);
}


// =========================
// THỐNG KÊ THEO TUẦN
// =========================

public function thongKeTheoTuan()
{
    $taiKhoanId = Auth::id();

    $startWeek = Carbon::now()->startOfWeek();
    $endWeek   = Carbon::now()->endOfWeek();

    $data = DiemDanh::where('tai_khoan_id', $taiKhoanId)
        ->whereBetween('ngay', [$startWeek, $endWeek])
        ->get()
        ->map(function ($item) {

            $soGio = 0;

            if ($item->gio_vao && $item->gio_ra) {

                $vao = Carbon::parse($item->gio_vao);
                $ra  = Carbon::parse($item->gio_ra);

                $soGio = round(
                    $vao->diffInMinutes($ra) / 60,
                    2
                );
            }

            return [
                'ngay'    => $item->ngay,
                'gio_vao' => $item->gio_vao,
                'gio_ra'  => $item->gio_ra,
                'so_gio'  => $soGio,
            ];
        });

    return response()->json([

        'tong_gio' => round(
            $data->sum('so_gio'),
            2
        ),

        'data' => $data
    ]);
}


// =========================
// THỐNG KÊ THEO NĂM
// =========================

public function thongKeTheoNam(Request $request)
{
    $taiKhoanId = Auth::id();

    $nam = $request->nam ?? now()->year;

    $data = DiemDanh::where('tai_khoan_id', $taiKhoanId)
        ->whereYear('ngay', $nam)
        ->get()
        ->groupBy(function ($item) {
            return Carbon::parse($item->ngay)->month;
        })
        ->map(function ($items, $thang) {

            $tongGio = 0;

            foreach ($items as $item) {

                if ($item->gio_vao && $item->gio_ra) {

                    $vao = Carbon::parse($item->gio_vao);
                    $ra  = Carbon::parse($item->gio_ra);

                    $tongGio += $vao
                        ->diffInMinutes($ra) / 60;
                }
            }

            return [
                'thang' => $thang,
                'tong_gio' => round($tongGio, 2),
            ];
        })
        ->values();

    return response()->json([
        'nam' => $nam,
        'data' => $data
    ]);
}
// =========================
// ADMIN TẠO ĐIỂM DANH
// =========================

public function adminCheckIn(Request $request)
{
    $request->validate([
        'tai_khoan_id' => 'required',
        'ngay'         => 'required|date',
        'gio_vao'      => 'required',
    ]);

    $exists = DiemDanh::where(
        'tai_khoan_id',
        $request->tai_khoan_id
    )
    ->where(
        'ngay',
        $request->ngay
    )
    ->first();

    if ($exists) {

        return response()->json([
            'message' => 'Nhân viên đã được điểm danh trong ngày này'
        ], 422);
    }

    $diemDanh = DiemDanh::create([

        'tai_khoan_id' => $request->tai_khoan_id,

        'ngay'         => $request->ngay,

        'gio_vao'      => $request->gio_vao,

        'gio_ra'       => $request->gio_ra,

        'trang_thai'   => $request->trang_thai ?? 'Dung_gio',
    ]);

    return response()->json([
        'message' => 'Tạo điểm danh thành công',
        'data'    => $diemDanh
    ]);
}
// =========================
// ADMIN SỬA ĐIỂM DANH
// =========================

public function updateAttendance(
    Request $request,
    $id
)
{
    $request->validate([
        'tai_khoan_id' => 'required',
        'ngay'         => 'required|date',
        'gio_vao'      => 'required',
    ]);

    $diemDanh = DiemDanh::find($id);

    if (!$diemDanh) {

        return response()->json([
            'message' => 'Không tìm thấy điểm danh'
        ], 404);
    }

    $exists = DiemDanh::where(
        'tai_khoan_id',
        $request->tai_khoan_id
    )
    ->where(
        'ngay',
        $request->ngay
    )
    ->where(
        'id',
        '!=',
        $id
    )
    ->exists();

    if ($exists) {

        return response()->json([
            'message' => 'Nhân viên đã có điểm danh ngày này'
        ], 422);
    }

    $diemDanh->update([

        'tai_khoan_id' => $request->tai_khoan_id,

        'ngay'         => $request->ngay,

        'gio_vao'      => $request->gio_vao,

        'gio_ra'       => $request->gio_ra,

        'trang_thai'   => $request->trang_thai,
    ]);

    return response()->json([
        'message' => 'Cập nhật thành công',
        'data'    => $diemDanh
    ]);
}
// =========================
// ADMIN XÓA ĐIỂM DANH
// =========================

public function destroyAttendance($id)
{
    $diemDanh = DiemDanh::find($id);

    if (!$diemDanh) {

        return response()->json([
            'message' => 'Không tìm thấy điểm danh'
        ], 404);
    }

    $diemDanh->delete();

    return response()->json([
        'message' => 'Xóa điểm danh thành công'
    ]);
}
}