<?php

namespace App\Http\Controllers;

use App\Models\HoaDon;
use App\Models\KhamBenh;
use App\Models\TiepDon;
use App\Models\LichSuKhoThuoc;
use App\Models\Quy;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;

class HoaDonController extends Controller
{

    /**
     * =========================
     * CHI TIẾT HÓA ĐƠN
     * =========================
     */

    public function index()
    {

        try {

            $data = TiepDon::with([

                'benhNhan',

                'bacSi',

                'hoaDon',

                'khamBenh'

            ])

            ->orderBy('id', 'desc')

            ->get();

            return response()->json(

                $data->map(function ($item) {

                    return [

                        /**
                         * TIẾP ĐÓN
                         */

                        'id' =>

                            $item->id,

                        'tiep_don_id' =>

                            $item->id,

                        /**
                         * KHÁM BỆNH
                         */

                        'kham_benh_id' =>

                            $item
                                ->khamBenh
                                ?->id,

                        /**
                         * BỆNH NHÂN
                         */

                        'benh_nhan' => [

                            'id' =>

                                $item
                                    ->benhNhan
                                    ?->id,

                            'ho_ten' =>

                                $item
                                    ->benhNhan
                                    ?->ho_ten,

                            'so_dien_thoai' =>

                                $item
                                    ->benhNhan
                                    ?->so_dien_thoai,
                        ],

                        /**
                         * BÁC SĨ
                         */

                        'bac_si' =>

                            $item
                                ->bacSi
                                ?->ho_ten,

                        /**
                         * HÓA ĐƠN
                         */

                        'hoa_don' =>

                            $item
                                ->hoaDon,

                        /**
                         * CREATED
                         */

                        'created_at' =>

                            $item
                                ->created_at
                    ];
                })
            );

        } catch (\Throwable $e) {

            return response()->json([

                'success' => false,

                'message' =>

                    $e->getMessage()

            ], 500);
        }
    }

    /**
     * =========================
     * CHI TIẾT HÓA ĐƠN
     * =========================
     */

    public function show($id)
    {

        try {

            $khamBenh = KhamBenh::with([

                'chiDinh.dichVu',

                'donThuoc.chiTietDonThuoc.thuoc',

                'tiepDon.benhNhan',

                'bacSi'

            ])->findOrFail($id);

            $benhNhan =
                $khamBenh
                    ->tiepDon
                    ?->benhNhan;

            // =====================================
            // DỊCH VỤ
            // =====================================

            $dichVuGrouped =

                $khamBenh
                    ->chiDinh
                    ->groupBy('dich_vu_id');

            $dichVuList =

                $dichVuGrouped
                    ->map(function ($items) {

                        $first =
                            $items->first();

                        $gia =

                            $first
                                ->dichVu
                                ?->gia

                            ?? 0;

                        $soLuong =
                            $items->count();

                        return [

                            'id' =>

                                $first->id,

                            'ten' =>

                                $first
                                    ->dichVu
                                    ?->ten_dich_vu

                                ?? 'N/A',

                            'so_luong' =>

                                $soLuong,

                            'don_gia' =>

                                $gia,

                            'thanh_tien' =>

                                $gia
                                *
                                $soLuong,

                            'rang' =>

                                $items
                                    ->pluck('ket_qua')
                                    ->filter()
                                    ->values()
                        ];
                    })

                    ->values();

            // =====================================
            // THUỐC
            // =====================================

            $thuocList = [];

            if ($khamBenh->donThuoc) {

                $thuocGrouped =

                    $khamBenh
                        ->donThuoc
                        ->chiTietDonThuoc
                        ->groupBy('thuoc_id');

                $thuocList =

                    $thuocGrouped
                        ->map(function ($items) {

                            $first =
                                $items->first();

                            $gia =

                                $first
                                    ->thuoc
                                    ?->gia

                                ?? 0;

                            $soLuong =

                                $items
                                    ->sum('so_luong');

                            return [

                                'id' =>

                                    $first->id,

                                'ten' =>

                                    $first
                                        ->thuoc
                                        ?->ten_thuoc

                                    ?? 'N/A',

                                'so_luong' =>

                                    $soLuong,

                                'don_gia' =>

                                    $gia,

                                'thanh_tien' =>

                                    $gia
                                    *
                                    $soLuong
                            ];
                        })

                        ->values();
            }

            // =====================================
            // TỔNG TIỀN
            // =====================================

            $tongTienDichVu =

                $dichVuList
                    ->sum('thanh_tien');

            $tongTienThuoc =

                collect($thuocList)
                    ->sum('thanh_tien');

            $tongTien =

                $tongTienDichVu
                +
                $tongTienThuoc;

            return response()->json([

                'kham_benh_id' =>

                    $khamBenh->id,

                'benh_nhan' => [

                    'id' =>

                        $benhNhan?->id,

                    'ho_ten' =>

                        $benhNhan?->ho_ten,

                    'so_dien_thoai' =>

                        $benhNhan?->so_dien_thoai,
                ],

                'bac_si' =>

                    $khamBenh
                        ->bacSi
                        ?->ho_ten,

                'dich_vu' =>

                    $dichVuList,

                'thuoc' =>

                    $thuocList,

                'tong_tien_dich_vu' =>

                    $tongTienDichVu,

                'tong_tien_thuoc' =>

                    $tongTienThuoc,

                'tong_tien' =>

                    $tongTien
            ]);

        } catch (\Exception $e) {

            return response()->json([

                'success' => false,

                'message' =>
                    $e->getMessage(),

                'line' =>
                    $e->getLine()

            ], 500);
        }
    }

    /**
     * ==========================================
     * THANH TOÁN
     * ==========================================
     */

    public function thanhToan(
Request $request,
$id
)
{

try {

    $khamBenh = KhamBenh::with([

        'tiepDon',

        'chiDinh.dichVu',

        'donThuoc.chiTietDonThuoc.thuoc'

    ])->findOrFail($id);

    // =====================================
    // TỔNG DỊCH VỤ
    // =====================================

    $tongTienDichVu =

        $khamBenh
            ->chiDinh
            ->sum(fn($cd) =>

                $cd
                    ->dichVu
                    ?->gia

                ?? 0
            );

    // =====================================
    // TỔNG THUỐC
    // =====================================

    $tongTienThuoc = 0;

    if ($khamBenh->donThuoc) {

        $tongTienThuoc =

            $khamBenh
                ->donThuoc
                ->chiTietDonThuoc
                ->sum(fn($ct) =>

                    (

                        $ct
                            ->thuoc
                            ?->gia

                        ?? 0

                    )

                    *

                    (

                        $ct->so_luong
                        ?? 1
                    )
                );

        // =====================================
        // TRỪ KHO + LỊCH SỬ
        // =====================================

        foreach (

            $khamBenh
                ->donThuoc
                ->chiTietDonThuoc

            as $ct

        ) {

            if ($ct->thuoc) {

                $thuoc =
                    $ct->thuoc;

                $thuoc->update([

                    'so_luong_ton' =>

                        max(

                            0,

                            (

                                $thuoc->so_luong_ton
                                ?? 0

                            )

                            -

                            (

                                $ct->so_luong
                                ?? 0
                            )
                        )
                ]);

                LichSuKhoThuoc::create([

                    'thuoc_id' =>
                        $thuoc->id,

                    'trang_thai' =>
                        'xuat_kho',

                    'so_luong' =>
                        $ct->so_luong ?? 0,

                    'gia_nhap' =>
                        0,

                    'gia_xuat' =>
                        $thuoc->gia ?? 0,

                    'ghi_chu' =>
                        'Xuất thuốc khi thanh toán hóa đơn',
                ]);
            }
        }
    }

    // =====================================
    // TỔNG
    // =====================================

    $tongTien =

        $tongTienDichVu
        +
        $tongTienThuoc;

    $tienMat =
        $request->tien_mat_khach_dua
        ?? 0;

    $tienCK =
        $request->tien_chuyen_khoan
        ?? 0;

    $tongKhachTra =
        $tienMat + $tienCK;

    $tienThua =
        $tongKhachTra - $tongTien;

    // =====================================
    // TẠO HÓA ĐƠN
    // =====================================

    $hoaDon = HoaDon::create([

        'tiep_don_id' =>

            $khamBenh
                ->tiepDon
                ?->id,

        'tong_tien' =>
            $tongTien,

        'tien_khach_dua' =>
            $tongKhachTra,

        'tien_tra_lai' =>

            $tienThua > 0
                ? $tienThua
                : 0,

        'phuong_thuc_thanh_toan' =>

            $request
                ->phuong_thuc_thanh_toan,

        'trang_thai' =>
            'da_thanh_toan',

        'thoi_diem_thanh_toan' =>
            now()
    ]);
    if ($khamBenh->tiepDon) {

        $khamBenh->tiepDon->update([
            'trang_thai' => 'da_thanh_toan'
        ]);

    }

    // =====================================
    // CỘNG QUỸ + LỊCH SỬ QUỸ
    // =====================================

    if (
        $request->phuong_thuc_thanh_toan
        === 'tien_mat'
    ) {

        $quy = Quy::first();

        if ($quy) {

            $quy->increment(
                'so_du_hien_tai',
                $tongTien
            );

            $quy->refresh();

            DB::table(
                'giao_dich_quys'
            )->insert([

                'quy_id' =>
                    $quy->id,

                'tai_khoan_id' =>
                    Auth::id(),

                'loai' =>
                    'Thu_tien_mat',

                'so_tien' =>
                    $tongTien,

                'so_du_sau_giao_dich' =>
                    $quy->so_du_hien_tai,

                'noi_dung' =>
                    'Thu tiền mặt từ hóa đơn #' .
                    $hoaDon->id,

                'created_at' =>
                    now(),

                'updated_at' =>
                    now(),
            ]);
        }
    }
    if($request->phuong_thuc_thanh_toan === 'chuyen_khoan') {
        $quy = Quy::first();
        if ($quy) {
            $quy->increment('so_du_hien_tai', $tongTien);
            $quy->refresh();
            DB::table('giao_dich_quys')->insert([
                'quy_id' => $quy->id,
                'tai_khoan_id' => Auth::id(),
                'loai' => 'Thu',
                'so_tien' => $tongTien,
                'so_du_sau_giao_dich' => $quy->so_du_hien_tai,
                'noi_dung' => 'Thu tiền chuyển khoản từ hóa đơn #' . $hoaDon->id,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }
    if ($request->phuong_thuc_thanh_toan === 'hon_hop') {

    $quy = Quy::first();

    /**
     * TIỀN MẶT
     */
    if ($tienMat > 0 && $quy) {

        $quy->increment('so_du_hien_tai', $tienMat);

        $quy->refresh();

        DB::table('giao_dich_quys')->insert([

            'quy_id' => $quy->id,

            'tai_khoan_id' => Auth::id(),

            'loai' => 'Thu_tien_mat',

            'so_tien' => $tienMat,

            'so_du_sau_giao_dich' => $quy->so_du_hien_tai,

            'noi_dung' => 'Thu tiền mặt từ hóa đơn #' . $hoaDon->id,

            'created_at' => now(),

            'updated_at' => now(),
        ]);
    }

    /**
     * CHUYỂN KHOẢN
     */
    if ($tienCK > 0) {

        DB::table('giao_dich_quys')->insert([

            'quy_id' => $quy?->id,

            'tai_khoan_id' => Auth::id(),

            'loai' => 'Thu',

            'so_tien' => $tienCK,

            'so_du_sau_giao_dich' => $quy?->so_du_hien_tai ?? 0,

            'noi_dung' => 'Thu tiền chuyển khoản từ hóa đơn #' . $hoaDon->id,

            'created_at' => now(),

            'updated_at' => now(),
        ]);
    }
}
    return response()->json([

        'success' => true,

        'message' =>
            'Thanh toán thành công',

        'hoa_don' =>
            $hoaDon
    ]);

} catch (\Throwable $e) {

    return response()->json([

        'success' => false,

        'message' =>
            $e->getMessage(),

        'line' =>
            $e->getLine()

    ], 500);
}
}
public function patientInvoices()
{
    try {

        $userId = Auth::id();

        $hoaDons = HoaDon::with([

            'tiepDon.benhNhan',

            'tiepDon.bacSi',

            'tiepDon.khamBenh'

        ])

        ->whereHas(

            'tiepDon.benhNhan',

            function ($q) use ($userId) {

                $q->where(
                    'tai_khoan_id',
                    $userId
                );
            }
        )

        ->latest()

        ->get();

        return response()->json([

            'success' => true,

            'data' =>

                $hoaDons->map(

                    function ($item) {

                        return [

                            'hoa_don_id' =>

                                $item->id,

                            'tong_tien' =>

                                $item->tong_tien,

                            'trang_thai' =>

                                $item->trang_thai,

                            'phuong_thuc_thanh_toan' =>

                                $item
                                    ->phuong_thuc_thanh_toan,

                            'thoi_diem_thanh_toan' =>

                                $item
                                    ->thoi_diem_thanh_toan,

                            'bac_si' =>

                                $item
                                    ->tiepDon
                                    ?->bacSi
                                    ?->ho_ten,

                            'created_at' =>

                                $item
                                    ->created_at,
                        ];
                    }
                )
        ]);

    } catch (\Throwable $e) {

        return response()->json([

            'success' => false,

            'message' =>
                $e->getMessage()

        ], 500);
    }
}
public function getHoaDonByKhamBenh($khamBenhId)
{
    try {

        $khamBenh = KhamBenh::with([
            'tiepDon.benhNhan',
            'bacSi'
        ])->find($khamBenhId);

        if (!$khamBenh) {
            return response()->json([
                'success' => false,
                'message' => 'Không tìm thấy phiếu khám'
            ], 404);
        }

        $hoaDon = HoaDon::where(
            'tiep_don_id',
            $khamBenh->tiep_don_id
        )->first();

        if (!$hoaDon) {
            return response()->json([
                'success' => false,
                'message' => 'Chưa có hóa đơn cho phiếu khám này'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => [
                'hoa_don_id' => $hoaDon->id,
                'kham_benh_id' => $khamBenh->id,
                'benh_nhan' => $khamBenh->tiepDon?->benhNhan?->ho_ten,
                'bac_si' => $khamBenh->bacSi?->ho_ten,
                'tong_tien' => $hoaDon->tong_tien,
                'tien_khach_dua' => $hoaDon->tien_khach_dua,
                'tien_tra_lai' => $hoaDon->tien_tra_lai,
                'phuong_thuc_thanh_toan' => $hoaDon->phuong_thuc_thanh_toan,
                'trang_thai' => $hoaDon->trang_thai,
                'thoi_diem_thanh_toan' => $hoaDon->thoi_diem_thanh_toan,
            ]
        ]);

    } catch (\Exception $e) {

        return response()->json([
            'success' => false,
            'message' => $e->getMessage()
        ], 500);
    }
}

public function getAllHoaDonTheoBenhNhan($taiKhoanId)
{
    try {

        $hoaDon = HoaDon::with([
            'tiepDon.benhNhan',
            'tiepDon.bacSi',
            'tiepDon.khamBenh.chiDinh.dichVu',
            'tiepDon.khamBenh.donThuoc.chiTietDonThuoc.thuoc',
        ])
        ->whereHas('tiepDon.benhNhan', function ($q) use ($taiKhoanId) {
            $q->where('tai_khoan_id', $taiKhoanId);
        })
        ->latest()
        ->first();

        if (!$hoaDon) {
            return response()->json([
                'success' => false,
                'message' => 'Không tìm thấy hóa đơn'
            ], 404);
        }

        $khamBenh = $hoaDon->tiepDon->khamBenh;

        // ==========================
        // DỊCH VỤ
        // ==========================

        $dichVu = [];

        if ($khamBenh) {

            $dichVu = $khamBenh->chiDinh
                ->groupBy('dich_vu_id')
                ->map(function ($items) {

                    $first = $items->first();

                    $gia = $first->dichVu?->gia ?? 0;

                    return [

                        'ten' => $first->dichVu?->ten_dich_vu,

                        'so_luong' => $items->count(),

                        'don_gia' => $gia,

                        'thanh_tien' => $gia * $items->count(),

                        'rang' => $items
                            ->pluck('ket_qua')
                            ->filter()
                            ->values(),
                    ];
                })
                ->values();
        }

        // ==========================
        // THUỐC
        // ==========================

        $thuoc = [];

        if ($khamBenh && $khamBenh->donThuoc) {

            $thuoc = $khamBenh
                ->donThuoc
                ->chiTietDonThuoc
                ->groupBy('thuoc_id')
                ->map(function ($items) {

                    $first = $items->first();

                    $gia = $first->thuoc?->gia ?? 0;

                    $sl = $items->sum('so_luong');

                    return [

                        'ten' => $first->thuoc?->ten_thuoc,

                        'so_luong' => $sl,

                        'don_gia' => $gia,

                        'thanh_tien' => $gia * $sl,
                    ];
                })
                ->values();
        }
        return response()->json([

            'success' => true,

            'data' => [[

                'hoa_don_id' => $hoaDon->id,

                'benh_nhan' => $hoaDon->tiepDon?->benhNhan,

                'bac_si' => $hoaDon->tiepDon?->bacSi?->ho_ten,

                'tong_tien' => $hoaDon->tong_tien,

                'tien_khach_dua' => $hoaDon->tien_khach_dua,

                'tien_tra_lai' => $hoaDon->tien_tra_lai,

                'phuong_thuc_thanh_toan' => $hoaDon->phuong_thuc_thanh_toan,

                'trang_thai' => $hoaDon->trang_thai,

                'thoi_diem_thanh_toan' => $hoaDon->thoi_diem_thanh_toan,

                'dich_vu' => $dichVu,

                'thuoc' => $thuoc,

                'tong_tien_dich_vu' => collect($dichVu)->sum('thanh_tien'),

                'tong_tien_thuoc' => collect($thuoc)->sum('thanh_tien'),

            ]]
        ]);
    } catch (\Throwable $e) {

        return response()->json([

            'success' => false,

            'message' => $e->getMessage(),

            'line' => $e->getLine()

        ], 500);
    }
}
}
