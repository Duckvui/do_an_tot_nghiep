<?php

namespace App\Http\Controllers;

use App\Models\DonXinNghi;
use App\Models\DiemDanh;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Carbon\CarbonPeriod;

class DonXinNghiController extends Controller
{
    // =========================
    // LIST
    // =========================

    public function index()
    {
        return response()->json(

            DonXinNghi::with(
                'taiKhoan'
            )
            ->latest()
            ->get()
        );
    }

    // =========================
    // TẠO ĐƠN
    // =========================

    public function store(Request $request)
    {
        $request->validate([

            'tu_ngay' => 'required|date',

            'den_ngay' => 'required|date',

            'ly_do' => 'required',
        ]);

        $data = DonXinNghi::create([

            'tai_khoan_id' => Auth::id(),

            'tu_ngay' => $request->tu_ngay,

            'den_ngay' => $request->den_ngay,

            'ly_do' => $request->ly_do,
        ]);

        return response()->json([

            'message' => 'Gửi đơn thành công',

            'data' => $data
        ]);
    }

    // =========================
    // DUYỆT ĐƠN
    // =========================
public function duyet($id)
{
    $don = DonXinNghi::find($id);

    if (!$don) {

        return response()->json([
            'message' => 'Không tìm thấy đơn'
        ], 404);
    }

    // =========================
    // DUYỆT ĐƠN
    // =========================

    $don->update([
        'trang_thai' => 'da_duyet'
    ]);

    // =========================
    // TẠO ĐIỂM DANH CÓ PHÉP
    // =========================

    $period = CarbonPeriod::create(

        $don->tu_ngay,

        $don->den_ngay
    );

    foreach ($period as $date) {

        DiemDanh::updateOrCreate(

            [
                'tai_khoan_id' =>

                    $don->tai_khoan_id,

                'ngay' =>

                    $date
                    ->format('Y-m-d'),
            ],

            [
                'trang_thai' => 'Co_phep',

                'gio_vao' => null,

                'gio_ra' => null,
            ]
        );
    }

    return response()->json([

        'message' => 'Duyệt đơn thành công'
    ]);
}

    // =========================
    // TỪ CHỐI
    // =========================

    public function tuChoi($id)
    {
        $don = DonXinNghi::find($id);

        $don->update([
            'trang_thai' => 'tu_choi'
        ]);

        return response()->json([
            'message' => 'Đã từ chối đơn'
        ]);
    }

        public function show($id)
        {
            $don = DonXinNghi::with(
                'taiKhoan'
            )->find($id);

            if (!$don) {

                return response()->json([

                    'message' =>

                        'Không tìm thấy đơn'

                ], 404);
            }

            return response()->json([

                'data' => $don
            ]);
        }
}
