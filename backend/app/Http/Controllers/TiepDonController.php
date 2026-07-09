<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

use App\Models\BenhNhan;
use App\Models\TiepDon;
use App\Models\KhamBenh;
use App\Events\TiepDonCreated;
use Carbon\Carbon;

class TiepDonController extends Controller
{
    /**
     * =========================
     * TIẾP NHẬN BỆNH NHÂN
     * =========================
     */
    public function getDanhSachChoKhamTheoPhong()
        {
            $data = TiepDon::select(
                    'phong_id',
                    DB::raw('COUNT(*) as so_luong')
                )
                ->whereDate('thoi_gian', today())
                ->where('trang_thai', 'cho_kham')
                ->groupBy('phong_id')
                ->with('phong')
                ->get();

            return response()->json($data);
        }
    public function store(Request $request)
    {
        DB::beginTransaction();

        try {

            /**
             * =========================
             * CHECK BỆNH NHÂN
             * =========================
             */

        $benhNhan = BenhNhan::where([
                ['so_dien_thoai', $request->phone],
                ['ho_ten', $request->name],
                ['ngay_sinh', $request->birth],
                ['dia_chi',$request->location],
                ['gioi_tinh',$request->gender],
            ])->first();   

            /**
             * =========================
             * NẾU CHƯA CÓ
             * =========================
             */

            if (!$benhNhan) {

                $benhNhan = BenhNhan::create([

                    'ho_ten' =>

                        $request->name,

                    'ngay_sinh' =>

                        $request->birth,

                    'gioi_tinh' =>

                        $request->gender,

                    'so_dien_thoai' =>

                        $request->phone,

                    'dia_chi' =>

                        $request->location,
                ]);
            }

            /**
             * =========================
             * STT TRONG NGÀY
             * =========================
             */

            $today = Carbon::today();

            $maxSttToday = TiepDon::whereDate(

                'created_at',

                $today

            )->max('stt');

            $nextStt =

                ($maxSttToday ?? 0) + 1;

            /**
             * =========================
             * TẠO TIẾP ĐÓN
             * =========================
             */

            $tiepDon = TiepDon::create([

                'benh_nhan_id' =>

                    $benhNhan->id,

                'bac_si_id' =>

                    $request->bac_si_id ?? 1,

                'phong_id' =>

                    $request->phong_id ?? 1,

                'dich_vu_id' =>

                    $request->services[0] ?? null,

                'trang_thai' =>

                    'cho_kham',

                'thoi_gian' =>

                    now(),

                'stt' =>

                    $nextStt,

                'gio_hen' =>

                    $request->gio_hen ?? null,

                'loai_tiep_don' =>

                    $request->loai_tiep_don
                    ?? 'vang_lai',
            ]);

            /**
             * =========================
             * TẠO KHÁM BỆNH
             * =========================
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

            event(new TiepDonCreated());

            return response()->json([

                'message' =>

                    'Tiếp đón thành công',

                'benh_nhan_da_ton_tai' =>

                    $benhNhan->wasRecentlyCreated
                    ? false
                    : true,

                'benh_nhan_id' =>

                    $benhNhan->id,

                'tiep_don_id' =>

                    $tiepDon->id,

                'stt' =>

                    $nextStt,
            ]);
        } catch (\Exception $e) {

            DB::rollback();

            return response()->json([

                'message' =>

                    'Lỗi hệ thống',

                'error' =>

                    $e->getMessage()

            ], 500);
        }
    }

    /**
     * =========================
     * DANH SÁCH CHỜ KHÁM
     * =========================
     */

    public function getDanhSachChoKham(Request $request)
    {
        $query = TiepDon::with([

            'benhNhan',

            'bacSi',

            'dichVu'

        ])

        ->where(

            'trang_thai',

            'cho_kham'
        );

        /**
         * =========================
         * FILTER PHÒNG
         * =========================
         */

        if ($request->filled('phong_id')) {

            $query->where(

                'phong_id',

                $request->phong_id
            );
        }

        /**
         * =========================
         * SORT
         * =========================
         */

        $danhSach = $query

        ->orderByRaw("

            CASE

                WHEN gio_hen IS NULL
                OR gio_hen = ''

                THEN 1

                ELSE 0

            END ASC,

            gio_hen ASC,

            created_at ASC
        ")

        ->get();

        return response()->json(

            $danhSach
        );
    }

    /**
     * =========================
     * BẮT ĐẦU KHÁM
     * =========================
     */

    public function batDauKham($id)
    {
        DB::beginTransaction();

        try {

            $tiepDon = TiepDon::findOrFail($id);

            /**
             * =========================
             * UPDATE TIẾP ĐÓN
             * =========================
             */

            $tiepDon->update([

                'trang_thai' =>

                    'dang_kham'
            ]);

            /**
             * =========================
             * UPDATE KHÁM BỆNH
             * =========================
             */

            KhamBenh::where(

                'tiep_don_id',

                $id

            )->update([

                'trang_thai' =>

                    'dang_kham'
            ]);

            DB::commit();

            return response()->json([

                'message' =>

                    'Bác sĩ bắt đầu khám!'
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
     * DANH SÁCH ĐÃ KHÁM
     * =========================
     */

    public function getDanhSachDaKham(Request $request)
    {
        $query = TiepDon::with([

            'benhNhan',

            'dichVu',

            'khamBenh',

            'phong'

        ])

        ->whereNotIn(

            'trang_thai',

            [

                'cho_kham',

                'dang_kham'
            ]
        );

        /**
         * =========================
         * FILTER PHÒNG
         * =========================
         */

        if ($request->filled('phong_id')) {

            $query->where(

                'phong_id',

                $request->phong_id
            );
        }

        return response()->json(

            $query

            ->orderBy(

                'updated_at',

                'desc'
            )

            ->get()
        );
    }
    /**
     * =========================
     * XÓA LƯỢT TIẾP ĐÓN
     * =========================
     */
    public function destroy($id)
    {
        DB::beginTransaction();

        try {
            $tiepDon = TiepDon::findOrFail($id);

            // 1. Xóa các bản ghi liên quan ở bảng kham_benh trước để tránh lỗi khóa ngoại (Foreign Key)
            KhamBenh::where('tiep_don_id', $id)->delete();

            // 2. Tiến hành xóa bản ghi tiếp đón
            $tiepDon->update([
                'trang_thai' => 'da_huy'
            ]);

            DB::commit();

            return response()->json([
                'message' => 'Hủy đặt lịch khám khám thành công!'
            ], 200);

        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            DB::rollback();
            return response()->json([
                'message' => 'Không tìm thấy lượt tiếp đón cần xóa.'
            ], 404);
        } catch (\Exception $e) {
            DB::rollback();
            return response()->json([
                'message' => 'Lỗi hệ thống khi xóa',
                'error' => $e->getMessage()
            ], 500);
        }
    }
    /**
 * =========================
 * CẬP NHẬT THÔNG TIN TIẾP ĐÓN
 * =========================
 */
    public function update(Request $request, $id)
    {
        DB::beginTransaction();
        try {
            $tiepDon = TiepDon::findOrFail($id);

            // Lấy dịch vụ từ mảng 'services' mà React gửi lên
            // Nếu $request->services là mảng [1, 2], ta lấy phần tử đầu tiên
            $dichVuId = !empty($request->services) ? (is_array($request->services) ? $request->services[0] : $request->services) : $tiepDon->dich_vu_id;

            $tiepDon->update([
                'bac_si_id'    => $request->bac_si_id ?? $tiepDon->bac_si_id,
                'phong_id'     => $request->phong_id ?? $tiepDon->phong_id,
                'dich_vu_id'   => $dichVuId,
                'gio_hen'      => $request->gio_hen ?? $tiepDon->gio_hen,
                'loai_tiep_don'=> $request->loai_tiep_don ?? $tiepDon->loai_tiep_don,
            ]);

            // Cập nhật thêm bảng Bệnh Nhân nếu cần (vì trong React bạn gửi 'name', 'phone'...)
            if ($request->has('name')) {
                $tiepDon->benhNhan->update([
                    'ho_ten' => $request->name,
                    'so_dien_thoai' => $request->phone,
                    'dia_chi' => $request->location,
                ]);
            }

            DB::commit();
            return response()->json([
                'message' => 'Cập nhật thông tin tiếp đón thành công!',
                'data'    => $tiepDon
            ], 200);

        } catch (\Exception $e) {
            DB::rollback();
            return response()->json([
                'message' => 'Lỗi hệ thống khi cập nhật',
                'error'   => $e->getMessage()
            ], 500);
        }
    }
    public function thongKeTrangThai(Request $request)
    {
        $thang = $request->thang;
        $nam = $request->nam;

        return response()->json([

            [
                'name' => 'Chờ khám',
                'value' => TiepDon::where('trang_thai', 'cho_kham')
                    ->whereMonth('created_at', $thang)
                    ->whereYear('created_at', $nam)
                    ->count()
            ],

            [
                'name' => 'Đang khám',
                'value' => TiepDon::where('trang_thai', 'dang_kham')
                    ->whereMonth('created_at', $thang)
                    ->whereYear('created_at', $nam)
                    ->count()
            ],

            [
                'name' => 'Đã khám',
                'value' => TiepDon::where('trang_thai', 'da_kham')
                    ->whereMonth('created_at', $thang)
                    ->whereYear('created_at', $nam)
                    ->count()
            ],

            [
                'name' => 'Đã hủy',
                'value' => TiepDon::where('trang_thai', 'da_huy')
                    ->whereMonth('created_at', $thang)
                    ->whereYear('created_at', $nam)
                    ->count()
            ]

        ]);
    }

    public function thongKeLoaiTiepDon(Request $request)
    {
        $thang = $request->thang;
        $nam = $request->nam;

        return response()->json([

            [
                'name' => 'Đặt lịch',
                'value' => TiepDon::where('loai_tiep_don', 'dat_lich')
                    ->whereMonth('created_at', $thang)
                    ->whereYear('created_at', $nam)
                    ->count()
            ],

            [
                'name' => 'Khách vãng lai',
                'value' => TiepDon::where('loai_tiep_don', 'vang_lai')
                    ->whereMonth('created_at', $thang)
                    ->whereYear('created_at', $nam)
                    ->count()
            ]

        ]);
    }
}