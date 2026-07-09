<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\BenhNhan;

class BenhNhanController extends Controller
{
    /**
     * =========================
     * DANH SÁCH BỆNH NHÂN
     * =========================
     */

    public function index()
    {
        return response()->json(

            BenhNhan::latest()->get()
        );
    }

    /**
     * =========================
     * THÊM BỆNH NHÂN
     * =========================
     */

    public function store(Request $request)
    {
        try {

            /**
             * =========================
             * CHECK TRÙNG SĐT
             * =========================
             */

            $bn = BenhNhan::where(

                'so_dien_thoai',

                $request->phone

            )->first();
           
            /**
             * =========================
             * ĐÃ TỒN TẠI
             * =========================
             */

            if ($bn) {

                return response()->json([

                    'message' =>

                        'Bệnh nhân đã tồn tại',

                    'data' =>

                        $bn
                ]);
            }

            /**
             * =========================
             * TẠO MỚI
             * =========================
             */

            $bn = BenhNhan::create([

                'ho_ten' =>

                    $request->name,

                'ngay_sinh' =>

                    $request->birth ?? null,

                'gioi_tinh' =>

                    $request->gender ?? null,

                'so_dien_thoai' =>

                    $request->phone ?? null,

                'dia_chi' =>

                    $request->location ?? null,
            ]);

            return response()->json([

                'message' =>

                    'Thêm bệnh nhân thành công',

                'data' =>

                    $bn
            ]);

        } catch (\Exception $e) {

            return response()->json([

                'message' =>

                    $e->getMessage(),

                'error' =>

                    $e->getMessage()

            ], 500);
        }
    }

    /**
     * =========================
     * UPDATE
     * =========================
     */

    public function update(
        Request $request,
        $id
    ) {

        $bn = BenhNhan::find($id);

        if (!$bn) {

            return response()->json([

                'message' =>

                    'Không tìm thấy'

            ], 404);
        }

        $bn->update([

            'ho_ten' =>

                $request->name
                ?? $bn->ho_ten,

            'ngay_sinh' =>

                $request->birth
                ?? $bn->ngay_sinh,

            'gioi_tinh' =>

                $request->gender
                ?? $bn->gioi_tinh,

            'so_dien_thoai' =>

                $request->phone
                ?? $bn->so_dien_thoai,

            'dia_chi' =>

                $request->location
                ?? $bn->dia_chi,
        ]);

        return response()->json([

            'message' =>

                'Cập nhật thành công',

            'data' =>

                $bn
        ]);
    }

    /**
     * =========================
     * DELETE
     * =========================
     */

    public function destroy($id)
    {
        $bn = BenhNhan::find($id);

        if (!$bn) {

            return response()->json([

                'message' =>

                    'Không tìm thấy'

            ], 404);
        }

        $bn->delete();

        return response()->json([

            'message' =>

                'Xóa thành công'
        ]);
    }

    /**
     * =========================
     * CHI TIẾT BỆNH NHÂN
     * =========================
     */

    public function show($id)
    {
        $bn = BenhNhan::with([

            /**
             * =========================
             * TÀI KHOẢN
             * =========================
             */

            'taiKhoan:id,email',

            /**
             * =========================
             * KHÁM BỆNH
             * =========================
             */

            'khamBenhs' => function ($q) {

                $q->select([

                    'kham_benh.id',

                    'tiep_don.benh_nhan_id',

                    'kham_benh.tiep_don_id',

                    'kham_benh.bac_si_id',

                    'kham_benh.ket_luan',

                    'kham_benh.trang_thai',

                    'kham_benh.created_at'
                ])

                ->latest(
                    'kham_benh.created_at'
                );
            },

            /**
             * =========================
             * ĐẶT LỊCH
             * =========================
             */

            'datLiches' => function ($q) {

                $q->select([

                    'id',

                    'benh_nhan_id',

                    'bac_si_id',

                    'ngay_hen',

                    'gio_hen',

                    'tinh_trang',

                    'created_at'
                ])

                ->latest();
            },

            /**
             * =========================
             * TIẾP ĐÓN
             * =========================
             */

            'tiepDons' => function ($q) {

                $q->select([

                    'id',

                    'benh_nhan_id',

                    'phong_id',

                    'bac_si_id',

                    'trang_thai',

                    'thoi_gian'
                ])

                ->latest('thoi_gian');
            }

        ])

        ->select([

            'id',

            'tai_khoan_id',

            'ho_ten',

            'ngay_sinh',

            'gioi_tinh',

            'so_dien_thoai',

            'dia_chi',

            'created_at'
        ])

        ->find($id);

        /**
         * =========================
         * KHÔNG TÌM THẤY
         * =========================
         */

        if (!$bn) {

            return response()->json([

                'message' =>

                    'Không tìm thấy bệnh nhân'

            ], 404);
        }

        /**
         * =========================
         * RESPONSE
         * =========================
         */

        return response()->json([

            /**
             * =========================
             * THÔNG TIN
             * =========================
             */

            'id' =>

                $bn->id,

            'ho_ten' =>

                $bn->ho_ten,

            'ngay_sinh' =>

                $bn->ngay_sinh,

            'gioi_tinh' =>

                $bn->gioi_tinh,

            'so_dien_thoai' =>

                $bn->so_dien_thoai,

            'dia_chi' =>

                $bn->dia_chi,

            'created_at' =>

                $bn->created_at,

            /**
             * =========================
             * TÀI KHOẢN
             * =========================
             */

            'tai_khoan' =>

                $bn->taiKhoan

                ? [

                    'id' =>

                        $bn->taiKhoan->id,

                    'email' =>

                        $bn->taiKhoan->email,
                ]

                : null,

            /**
             * =========================
             * THỐNG KÊ
             * =========================
             */

            'thong_ke' => [

                'tong_lan_kham' =>

                    $bn->khamBenhs->count(),

                'tong_lich_hen' =>

                    $bn->datLiches->count(),

                'tong_don_thuoc' =>

                    $bn->donThuocs()->count(),

                'tong_chi_dinh' =>

                    $bn->chiDinhs()->count(),

                'tong_tiep_don' =>

                    $bn->tiepDons->count(),
            ],

            /**
             * =========================
             * DATA
             * =========================
             */

            'lich_su_kham' =>

                $bn->khamBenhs,

            'dat_lich' =>

                $bn->datLiches,

            'don_thuoc' =>

                $bn->donThuocs()->get(),

            'chi_dinh' =>

                $bn->chiDinhs()->get(),

            'tiep_don' =>

                $bn->tiepDons,
        ]);
    }
}