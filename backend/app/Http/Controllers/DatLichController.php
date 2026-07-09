<?php

namespace App\Http\Controllers;

use App\Models\DatLich;
use App\Models\TiepDon;
use App\Models\KhamBenh;
use App\Models\BenhNhan;
use App\Models\TaiKhoan;
use App\Models\ViTien;
use App\Models\ThanhToanDatLich;
use App\Models\GiaoDichVi;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;

use Carbon\Carbon;

class DatLichController extends Controller
{
    /**
     * =========================
     * DANH SÁCH LỊCH HẸN
     * =========================
     */
    public function index(Request $request)
    {
        $query = DatLich::with([

            'benhNhan',
            'bacSi',
            'dichVu'
        ]);

        if ($request->filled('bac_si_id')) {

            $query->where(
                'bac_si_id',
                $request->bac_si_id
            );
        }

        if ($request->filled('tinh_trang')) {

            $query->where(
                'tinh_trang',
                $request->tinh_trang
            );
        }

        $list = $query

            ->orderBy(
                'ngay_hen',
                'desc'
            )

            ->orderBy(
                'gio_hen',
                'asc'
            )

            ->get();

        return response()->json($list);
    }

    /**
     * =========================
     * TẠO LỊCH HẸN
     * =========================
     */
public function store(Request $request)
{
    $validator = Validator::make(

        $request->all(),

        [

            'benh_nhan_id' =>
                'required',

            'ngay_hen' =>
                'required|date|after_or_equal:today',

            'gio_hen' =>
                'required',

            'bac_si_id' =>
                'required|exists:bac_si,id',

            'dich_vu_id' =>
                'nullable|exists:dich_vu,id',
        ]
    );

    if ($validator->fails()) {

        return response()->json([

            'success' => false,

            'errors' =>
                $validator->errors()

        ], 422);
    }

    DB::beginTransaction();
// Không cho đặt lịch nhỏ hơn hoặc bằng thời gian hiện tại
    if ($request->ngay_hen == now()->toDateString()) {

        $thoiGianHen = Carbon::parse(
            $request->ngay_hen . ' ' . $request->gio_hen
        );

        if ($thoiGianHen->lte(now())) {
            return response()->json([
                'success' => false,
                'message' => 'Giờ hẹn phải lớn hơn thời gian hiện tại.'
            ], 422);
        }
    }
    try {

        // =========================
        // CHECK TRÙNG LỊCH
        // =========================

        if (

            $this->checkConflict(

                $request->bac_si_id,

                $request->ngay_hen,

                $request->gio_hen
            )
        ) {

            throw new \Exception(
                'Bác sĩ đã có lịch vào giờ này!'
            );
        }

        $vi = null;

        // =========================
        // THANH TOÁN VÍ
        // =========================

        if (
            $request->hinh_thuc_thanh_toan
            == 'vi'
        ) {

            $vi = ViTien::where(

                'tai_khoan_id',

                $request->benh_nhan_id

            )->first();

            if (!$vi) {

                throw new \Exception(
                    'Không tìm thấy ví'
                );
            }

            if (

                $vi->so_du <
                $request->so_tien

            ) {

                throw new \Exception(
                    'Số dư không đủ'
                );
            }

            // TRỪ TIỀN

            $vi->decrement(

                'so_du',

                $request->so_tien
            );

            // LƯU GIAO DỊCH VÍ

            GiaoDichVi::create([

                'vi_tien_id' =>
                    $vi->id,

                'so_tien' =>
                    $request->so_tien,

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
        }

        // =========================
        // TẠO LỊCH
        // =========================

        $datLich = DatLich::create([

            'benh_nhan_id' =>
                $request->benh_nhan_id,

            'bac_si_id' =>
                $request->bac_si_id,

            'dich_vu_id' =>
                $request->dich_vu_id,

            'ngay_hen' =>
                $request->ngay_hen,

            'gio_hen' =>
                $request->gio_hen,

            'ghi_chu' =>
                $request->ghi_chu,

            'tinh_trang' =>
                'cho_xac_nhan',
        ]);

        // =========================
        // LƯU THANH TOÁN ĐẶT LỊCH
        // =========================

        if (

            $request->hinh_thuc_thanh_toan
            == 'vi'

            &&

            $vi
        ) {

            ThanhToanDatLich::create([

                'dat_lich_id' =>
                    $datLich->id,

                'vi_tien_id' =>
                    $vi->id,

                'so_tien' =>
                    $request->so_tien,

                'hinh_thuc_thanh_toan' =>
                    'vi',

                'trang_thai' =>
                    'da_thanh_toan',

                'ma_giao_dich' =>
                    'TT' . time(),

                'ghi_chu' =>
                    'Thanh toán đặt lịch'
            ]);
        }

        DB::commit();

        return response()->json([

            'success' => true,

            'message' =>
                'Đặt lịch thành công',

            'data' =>
                $datLich

        ], 201);

    } catch (\Exception $e) {

        DB::rollBack();

        return response()->json([

            'success' => false,

            'message' =>
                $e->getMessage()

        ], 400);
    }
}
    /**
     * =========================
     * UPDATE LỊCH
     * =========================
     */
    public function update(
        Request $request,
        $id
    )
    {
        $datLich =
            DatLich::findOrFail($id);

        /**
         * CHECK-IN
         */
        if (
            $request->tinh_trang
            === 'da_den'
        ) {

            if (
                $datLich->tinh_trang
                === 'da_den'
            ) {

                return response()->json([

                    'message' =>
                        'Bệnh nhân đã check-in trước đó!'
                ], 400);
            }

            return $this->handleCheckIn(
                $datLich
            );
        }

        $validator = Validator::make(

            $request->all(),

            [

                'ngay_hen' =>
                    'date|after_or_equal:today',
            ]
        );

        if ($validator->fails()) {

            return response()->json([

                'errors' =>
                    $validator->errors()

            ], 422);
        }

        $datLich->update(
            $request->all()
        );

        return response()->json([

            'message' =>
                'Cập nhật lịch hẹn thành công!',

            'data' =>

                $datLich->load([

                    'benhNhan',
                    'bacSi',
                    'dichVu'
                ])
        ]);
    }

    /**
     * =========================
     * ĐỔI LỊCH KHÁM
     * =========================
     */
    public function getLichDaDat(Request $request){
        $request->validate([
            'bac_si_id' => 'required|exists:bac_si,id',
            'ngay_hen' => 'required|date|after_or_equal:today',
        ]);
    $lichdatontai = DatLich::where('bac_si_id', $request->bac_si_id)
        ->where('ngay_hen', $request->ngay_hen)
        ->where('tinh_trang', '!=', 'da_huy')
        ->get();
        return response()->json([
            'success' => true,
            'data' => $lichdatontai
        ]);
    }

    public function doiLich(
        Request $request,
        $id
    )
    {
        $datLich =
            DatLich::findOrFail($id);

        if (
            $datLich->tinh_trang
            != 'cho_xac_nhan'
        ) {

            return response()->json([

                'message' =>
                    'Không thể đổi lịch'
            ], 400);
        }

        $validator = Validator::make(

            $request->all(),

            [

                'ngay_hen' =>
                    'required|date|after_or_equal:today',

                'gio_hen' =>
                    'required',
            ]
        );

        if ($validator->fails()) {

            return response()->json([

                'errors' =>
                    $validator->errors()

            ], 422);
        }

        if (

            $this->checkConflict(

                $datLich->bac_si_id,

                $request->ngay_hen,

                $request->gio_hen,

                $datLich->id
            )
        ) {

            return response()->json([

                'message' =>
                    'Bác sĩ đã có lịch giờ này'
            ], 400);
        }

        $datLich->update([

            'ngay_hen' =>
                $request->ngay_hen,

            'gio_hen' =>
                $request->gio_hen,
        ]);

        return response()->json([

            'message' =>
                'Đổi lịch thành công',

            'data' =>
                $datLich
        ]);
    }

    /**
     * =========================
     * ĐỔI DỊCH VỤ + BÁC SĨ
     * =========================
     */
    public function doiDichVu(
        Request $request,
        $id
    )
    {
        $datLich =
            DatLich::findOrFail($id);

        if (
            $datLich->tinh_trang
            != 'cho_xac_nhan'
        ) {

            return response()->json([

                'message' =>
                    'Không thể đổi dịch vụ'
            ], 400);
        }

        $validator = Validator::make(

            $request->all(),

            [

                'dich_vu_id' =>
                    'required|exists:dich_vu,id',

                'bac_si_id' =>
                    'required|exists:bac_si,id',
            ]
        );

        if ($validator->fails()) {

            return response()->json([

                'errors' =>
                    $validator->errors()

            ], 422);
        }

        $datLich->update([

            'dich_vu_id' =>
                $request->dich_vu_id,

            'bac_si_id' =>
                $request->bac_si_id,
        ]);

        return response()->json([

            'message' =>
                'Đổi dịch vụ thành công',

            'data' =>
                $datLich
        ]);
    }

    /**
     * =========================
     * HỦY LỊCH KHÁM
     * =========================
     */
    public function huyLich($id)
{
    DB::beginTransaction();

    try {

        $datLich = DatLich::findOrFail($id);

        if ($datLich->tinh_trang != 'cho_xac_nhan') {

            return response()->json([
                'success' => false,
                'message' => 'Không thể hủy lịch'
            ], 400);
        }

        // =========================
        // TÌM THANH TOÁN ĐẶT LỊCH
        // =========================

        $thanhToan = ThanhToanDatLich::where(
            'dat_lich_id',
            $datLich->id
        )->first();

        // =========================
        // HOÀN TIỀN
        // =========================

        if (

            $thanhToan

            &&

            $thanhToan->hinh_thuc_thanh_toan == 'vi'

            &&

            $thanhToan->trang_thai == 'da_thanh_toan'

        ) {

            $vi = ViTien::find(
                $thanhToan->vi_tien_id
            );

            if ($vi) {

                // cộng tiền lại ví

                $vi->increment(
                    'so_du',
                    $thanhToan->so_tien
                );

                // lịch sử ví

                GiaoDichVi::create([

                    'vi_tien_id' =>
                        $vi->id,

                    'so_tien' =>
                        $thanhToan->so_tien,

                    'loai' =>
                        'hoan_tien',

                    'trang_thai' =>
                        'thanh_cong',

                    'ma_giao_dich' =>
                        'HT' . time(),

                    'cong_thanh_toan' =>
                        'WALLET',

                    'noi_dung' =>
                        'Hoàn tiền hủy lịch #' .
                        $datLich->id,
                ]);

                // cập nhật trạng thái thanh toán

                $thanhToan->update([

                    'trang_thai' =>
                        'da_hoan_tien'
                ]);
            }
        }

        // =========================
        // HỦY LỊCH
        // =========================

        $datLich->update([

            'tinh_trang' =>
                'da_huy'
        ]);

        DB::commit();

        return response()->json([

            'success' => true,

            'message' =>
                'Hủy lịch thành công'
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
    /**
     * =========================
     * CHECK-IN
     * =========================
     */
    private function handleCheckIn($datLich)
    {
        DB::beginTransaction();

        try {

            /**
             * UPDATE TRẠNG THÁI
             */
            $datLich->update([

                'tinh_trang' => 'da_den'
            ]);

            /**
             * TÌM BỆNH NHÂN
             */
            $benhNhan = BenhNhan::where(
                'tai_khoan_id',
                $datLich->benh_nhan_id
            )->first();

            /**
             * CHƯA CÓ => TẠO MỚI
             */
            if (!$benhNhan) {

                $taiKhoan = TaiKhoan::findOrFail(
                    $datLich->benh_nhan_id
                );

                $benhNhan = BenhNhan::create([

                    'tai_khoan_id' =>
                        $taiKhoan->id,

                    'ho_ten' =>
                        $taiKhoan->username,

                    'so_dien_thoai' =>
                        $taiKhoan->so_dien_thoai ?? null,
                ]);
            }

            /**
             * STT
             */
            $today = Carbon::today();

            $maxSttToday = TiepDon::whereDate(
                'created_at',
                $today
            )->max('stt');

            $nextStt =
                ($maxSttToday ?? 0) + 1;

            /**
             * TIẾP ĐÓN
             */
            $tiepDon = TiepDon::create([

                'benh_nhan_id' =>
                    $benhNhan->id,

                'bac_si_id' =>
                    $datLich->bac_si_id,

                'phong_id' =>

                    $datLich
                    ->bacSi
                    ->phong_id

                    ?? 1,

                'dich_vu_id' =>
                    $datLich->dich_vu_id,

                'trang_thai' =>
                    'cho_kham',

                'stt' =>
                    $nextStt,

                'loai_tiep_don' =>
                    'dat_lich',

                'gio_hen' =>
                    $datLich->gio_hen,

                'thoi_gian' =>
                    now(),
            ]);

            /**
             * KHÁM BỆNH
             */
            KhamBenh::create([

                'tiep_don_id' =>
                    $tiepDon->id,

                'bac_si_id' =>
                    $tiepDon->bac_si_id,

                'trang_thai' =>
                    'cho_kham',
            ]);

            DB::commit();

            return response()->json([

                'message' =>
                    'Check-in thành công!',

                'stt' =>
                    $nextStt
            ]);

        } catch (\Exception $e) {

            DB::rollback();

            return response()->json([

                'error' =>
                    $e->getMessage()

            ], 500);
        }
    }

    /**
     * =========================
     * XÓA LỊCH
     * =========================
     */
    public function destroy($id)
    {
        DatLich::findOrFail($id)
            ->delete();

        return response()->json([

            'message' =>
                'Đã xóa lịch hẹn'
        ]);
    }

    /**
     * =========================
     * CHECK TRÙNG LỊCH
     * =========================
     */
    private function checkConflict(
        $bac_si_id,
        $ngay,
        $gio,
        $excludeId = null
    )
    {
        return DatLich::where(
            'bac_si_id',
            $bac_si_id
        )

        ->where(
            'ngay_hen',
            $ngay
        )

        ->where(
            'gio_hen',
            $gio
        )

        ->where(
            'tinh_trang',
            '!=',
            'da_huy'
        )

        ->when(

            $excludeId,

            function ($q) use (
                $excludeId
            ) {

                return $q->where(
                    'id',
                    '!=',
                    $excludeId
                );
            }
        )

        ->exists();
    }
    public function taiKham(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'benh_nhan_id' => 'required|exists:benh_nhan,id',
            'bac_si_id'    => 'required|exists:bac_si,id',
            'ngay_hen'     => 'required|date|after_or_equal:today',
            'gio_hen'      => 'required',
            'dich_vu_id'   => 'nullable|exists:dich_vu,id',
            'phong_id'     => 'nullable',
            'kham_benh_id' => 'nullable|exists:kham_benh,id',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        // Kiểm tra trùng lịch
        if ($this->checkConflict($request->bac_si_id, $request->ngay_hen, $request->gio_hen)) {
            return response()->json(['message' => 'Bác sĩ đã có lịch giờ này!'], 400);
        }

        try {
            $taiKham = DatLich::create([
                'benh_nhan_id'   => $request->benh_nhan_id,
                'bac_si_id'      => $request->bac_si_id,
                'dich_vu_id'     => $request->dich_vu_id,
                'phong_id'       => $request->phong_id,
                'kham_benh_id'   => $request->kham_benh_id,
                'ngay_hen'       => $request->ngay_hen,
                'gio_hen'        => $request->gio_hen,
                'loai_dat_lich'  => 'tai_kham', 
                'tinh_trang'     => 'cho_xac_nhan',
                'ghi_chu'        => $request->ghi_chu
            ]);

            return response()->json([
                'message' => 'Đã tạo lịch tái khám thành công',
                'data'    => $taiKham
            ], 201);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Lỗi server: ' . $e->getMessage()], 500);
        }
    }
    /**
 * THỐNG KÊ TRẠNG THÁI LỊCH HẸN
 * Dùng cho biểu đồ Donut
 */
public function thongKeTrangThai()
{
    $stats = DatLich::select('tinh_trang', DB::raw('count(*) as total'))
        ->groupBy('tinh_trang')
        ->get();

    // Định nghĩa màu sắc và label thân thiện
    $mapping = [
        'cho_xac_nhan' => ['name' => 'Chờ xác nhận', 'color' => '#F59E0B'],
        'da_den'       => ['name' => 'Đã đến khám', 'color' => '#10B981'],
        'da_huy'       => ['name' => 'Đã hủy', 'color' => '#EF4444'],
    ];

    $result = $stats->map(function ($item) use ($mapping) {
        return [
            'name'  => $mapping[$item->tinh_trang]['name'] ?? $item->tinh_trang,
            'value' => $item->total,
            'color' => $mapping[$item->tinh_trang]['color'] ?? '#3B82F6'
        ];
    });

    return response()->json($result);
}
}