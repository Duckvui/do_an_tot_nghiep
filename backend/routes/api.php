<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Broadcast;
Broadcast::routes([
    'middleware' => ['auth:sanctum']
]);
use App\Http\Controllers\{
    AuthController,
    TaiKhoanController,
    DichVuController,
    ThuocController,
    DonThuocController,
    HoaDonController,
    BenhNhanController,
    TiepDonController,
    KhamBenhController,
    PhongKhamController,
    ChiDinhController,
    VatTuController,
    BacSiController,
    NhanSuController,
    DatLichController,
    GiaoDichViController,
    LichLamViecController,
    DiemDanhController,
    CaLamViecTienMatController, // Giữ nguyên Controller Ca làm việc mới
    PhieuThuChiCaController,
    LichSuKhoThuocController,
    ChiTietDonThuocController,
    VatTuNhapController,
    chiTietTieuHaoController,
    ThongKeController,
    QuyController,
    GiaoDichQuyController,
    DonXinNghiController,
    ThongBaoController,
    NguoiDungThongBaoController,
    MessageController,
    AIController
};

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::post('/login', [AuthController::class, 'login']);
Route::post('/ai/analyze', [AIController::class, 'analyze']);
Route::get('ca-dang-mo', [DiemDanhController::class, 'getCaDangMo']);
Route::get('/public/dich-vu', [DichVuController::class, 'index']);
Route::post('/public/dat-lich', [DatLichController::class, 'store']);
Route::post('/tai-khoan/dang-ky', [TaiKhoanController::class, 'register']);
Route::get('/public/bac-si', [NhanSuController::class, 'getDoctors']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/me', [TaiKhoanController::class, 'me']);
    Route::post('/me/update', [TaiKhoanController::class, 'updateProfile']);
    Route::post('/logout', [AuthController::class, 'logout']);
     Route::post('/chat/send', [MessageController::class, 'send']);
     Route::get('/chat/users',[MessageController::class, 'getChatUsers']);
     Route::get(
    '/chat/search',
    [MessageController::class, 'searchUsers']
);
    Route::get('/chat/{userId}', [MessageController::class, 'getMessages']);
    Route::match(
    ['post', 'put'],
    '/reset-password',
    [TaiKhoanController::class, 'resetPassword']);
    Route::get('benh-nhan', [BenhNhanController::class, 'index']);
    Route::get('/lich-lam-viec/tai-khoan/{id}',[LichLamViecController::class, 'getByTaiKhoan']);
    Route::get( '/diem-danh/thang', [DiemDanhController::class, 'thongKeTheoThang'] );
    Route::get( '/diem-danh/tuan', [DiemDanhController::class, 'thongKeTheoTuan'] );
    Route::get( '/diem-danh/nam', [DiemDanhController::class, 'thongKeTheoNam'] );
    Route::get('/don-xin-nghi', [DonXinNghiController::class, 'index']);
    Route::get( '/don-xin-nghi/{id}', [DonXinNghiController::class, 'show'] );
    Route::post( '/don-xin-nghi', [DonXinNghiController::class, 'store'] );
    Route::put( '/don-xin-nghi/duyet/{id}', [DonXinNghiController::class, 'duyet'] );
    Route::put( '/don-xin-nghi/tu-choi/{id}', [DonXinNghiController::class, 'tuChoi'] );
    Route::get('/thong-bao', [ThongBaoController::class, 'index']);
    Route::post('/thong-bao', [ThongBaoController::class, 'store']);
    Route::get('/nguoi-dung-thong-bao', [NguoiDungThongBaoController::class, 'index']);
    Route::middleware(['check.perm:admin,le_tan,bac_si,benh_nhan,duoc_si,thu_ngan'])->group(function () {
        Route::get('/dichvu', [DichVuController::class, 'index']);
        Route::get('/phong-kham', [PhongKhamController::class, 'index']);
        Route::get('/benhnhan', [BenhNhanController::class, 'index']);
        Route::get('/tiep-don/cho-kham', [TiepDonController::class, 'getDanhSachChoKham']);
        
        Route::get('/diem-danh', [DiemDanhController::class, 'index']);
        Route::post('/diem-danh/check-in', [DiemDanhController::class, 'checkIn']);
        Route::post('/diem-danh/check-out', [DiemDanhController::class, 'checkOut']);
    });

    // NHÓM QUYỀN: Admin, Lễ tân, Kế toán
    Route::middleware(['check.perm:admin,le_tan,thu_ngan'])->group(function () {
        // BỔ SUNG DÒNG NÀY: Để trị dứt điểm lỗi 404 api/ca-lam-viec ở phần Filter Frontend
        Route::get('ca-lam-viec', [CaLamViecTienMatController::class, 'index']); 
        
        Route::get('ca-lam-viec/hien-tai', [CaLamViecTienMatController::class, 'caHienTai']);
        Route::post('ca-lam-viec/mo-ca', [CaLamViecTienMatController::class, 'moCa']);
        Route::post('ca-lam-viec/chot-ca', [CaLamViecTienMatController::class, 'chotCa']);

        // Nghiệp vụ phiếu thu chi phát sinh ngoài hóa đơn trong ca
        Route::post('phieu-thu-chi/tao-phieu', [PhieuThuChiCaController::class, 'taoPhiPhieu']);
        Route::get('phieu-thu-chi/danh-sach', [PhieuThuChiCaController::class, 'dsPhieuTrongCa']);
        Route::apiResource( 'quy', QuyController::class ); 
        Route::get( 'giao-dich-quy', [GiaoDichQuyController::class, 'index'] );
        Route::post( 'giao-dich-quy/nap-quy', [GiaoDichQuyController::class, 'napQuy'] ); 
        Route::post( 'giao-dich-quy/rut-quy', [GiaoDichQuyController::class, 'rutQuy'] );
        
        Route::post('phieu-thu-chi-ca', [PhieuThuChiCaController::class, 'taoPhiPhieu']);
        Route::get('ds-phieu-trong-ca', [PhieuThuChiCaController::class, 'dsPhieuTrongCa']);
    });

    Route::middleware(['check.perm:admin,le_tan,thu_ngan,benh_nhan'])->group(function () {
        Route::delete('/tiep-don/{id}', [TiepDonController::class, 'destroy']);
        // Thêm dòng này vào nhóm quyền Lễ tân/Admin
        Route::put('/tiep-don/{id}', [TiepDonController::class, 'update']);
        Route::get('so-luong-cho-kham', [TiepDonController::class, 'getDanhSachChoKhamTheoPhong']);
        Route::apiResource('manage/dat-lich', DatLichController::class)->except(['store']);
        Route::put('/manage/dat-lich/check-in/{id}', [DatLichController::class, 'update']);
        Route::post('/tiep-don', [TiepDonController::class, 'store']);
        Route::apiResource('benhnhan', BenhNhanController::class)->except(['index']);
        Route::get('hoa-don', [HoaDonController::class, 'index']);
        Route::get('hoa-don/{tiepDonId}', [HoaDonController::class, 'show']);
        Route::post('hoa-don/thanh-toan/{tiepDonId}', [HoaDonController::class, 'thanhToan']);
        Route::get('/dich-vu/kham-tong-quat',[DichVuController::class,'khamTongQuat']);
        Route::get('/phong/phong-kham',[PhongKhamController::class,'getPhongKham']);

        
    });

    Route::middleware(['check.perm:admin,bac_si,duoc_si'])->group(function () {
        Route::apiResource('thuoc', ThuocController::class);
    });

    Route::middleware(['check.perm:admin,bac_si'])->group(function () {
        Route::get('/bac-si/lich-hen', [DatLichController::class, 'getLichTheoBacSi']);
        Route::put('/tiep-don/bat-dau-kham/{id}', [TiepDonController::class, 'batDauKham']);
        Route::post('/dat-lich/tai-kham', [DatLichController::class, 'taiKham']);
        Route::put('kham-benh/hoan-thanh/{id}', [KhamBenhController::class, 'hoanThanh']);
        Route::put('/kham-benh/hoan-thanh/{id}', [KhamBenhController::class, 'update']);
        Route::put('/chi-dinh/tiep-nhan/{id}', [ChiDinhController::class, 'tiepNhan']);
        Route::get('/kham-benh/da-kham', [KhamBenhController::class, 'getDanhSachDaKham']);
        Route::get('/tiep-don/da-kham', [TiepDonController::class, 'getDanhSachDaKham']);
        Route::post('/don-thuoc', [DonThuocController::class, 'create']);
        Route::get('/chi-dinh', [ChiDinhController::class, 'getAllChiDinh']);
        Route::put('/chi-dinh/hoan-thanh/{id}', [ChiDinhController::class, 'hoanThanh']);
        Route::get('kham-benh/chi-tiet/{id}', [KhamBenhController::class, 'chiTiet']);
        Route::get('/vat-tu-nhap',[VatTuNhapController::class, 'index']);
        Route::post('/vat-tu-nhap',[VatTuNhapController::class, 'store']);
        Route::get('phong-chi-dinh',[PhongKhamController::class, 'getPhongChiDinh']);
        Route::get('/dich-vu/kham-tong-quat',[DichVuController::class,'khamTongQuat']);
        Route::get('/dich-vu/dieu-tri',[DichVuController::class,'dieuTri']);
        Route::get('/dich-vu/tham-my',[DichVuController::class,'thamMy']);
    });

    Route::middleware(['check.perm:admin,duoc_si'])->group(function () {
        Route::apiResource('vat-tu', VatTuController::class);
        Route::post('/vat-tu/xuat-kho', [VatTuController::class, 'xuatKho']);
        Route::get('/lich-su-xuat', [VatTuController::class, 'getLichSu']);
        Route::get('/vat-tu-trash', [VatTuController::class, 'trash']);
        Route::put('/vat-tu/restore/{id}', [VatTuController::class, 'restore']);
        Route::get('/lich-su-kho-thuoc',[LichSuKhoThuocController::class, 'index']);
        Route::get('/lich-su-kho-thuoc/thong-ke',[LichSuKhoThuocController::class, 'thongKe']);
        Route::get('/lich-su-kho-thuoc/{id}',[LichSuKhoThuocController::class, 'show']);
        Route::post('/lich-su-kho-thuoc',[LichSuKhoThuocController::class, 'store']);
        Route::put('/lich-su-kho-thuoc/{id}',[LichSuKhoThuocController::class, 'update']);
        Route::delete('/lich-su-kho-thuoc/{id}',[LichSuKhoThuocController::class, 'destroy']);
        Route::post('/nhap-thuoc/{id}',[ThuocController::class,'nhapThuoc']);
        Route::get('/chi-tiet-tieu-hao',[ChiTietTieuHaoController::class, 'index']);
        Route::post('/xuat-thuoc-ngoai',[ThuocController::class,'XuatThuocNgoai']);
    });

    Route::middleware(['check.perm:admin'])->group(function () {
        Route::get('ca-lam-viec/lich-su', [CaLamViecTienMatController::class, 'lichSuCa']);
        Route::post('/diem-danh/admin-check-in',[DiemDanhController::class, 'adminCheckIn']);
        Route::apiResource('bacsi', BacSiController::class);
        Route::apiResource('nhansu', NhanSuController::class);
        Route::get('thong-ke/trang-thai-lich-hen', [DatLichController::class, 'thongKeTrangThai']);
        Route::get('/taikhoan', [TaiKhoanController::class, 'index']);
        Route::post('/taikhoan', [TaiKhoanController::class, 'store']);
        Route::put('/taikhoan/{id}', [TaiKhoanController::class, 'update']);
        Route::delete('/taikhoan/{id}', [TaiKhoanController::class, 'destroy']);
        Route::put('/diem-danh/{id}',[DiemDanhController::class, 'updateAttendance']);
        Route::delete('/diem-danh/{id}',[DiemDanhController::class, 'destroyAttendance']);
        Route::put('/taikhoan/reset-password/{id}', [TaiKhoanController::class, 'resetMatKhau']);
        Route::get('/taikhoan/{id}/quyen',[TaiKhoanController::class, 'getQuyen']);
        Route::put('/taikhoan/{id}/quyen',[TaiKhoanController::class, 'capNhatQuyen']);
        Route::get(
        'tiep-don/thong-ke-trang-thai',
        [TiepDonController::class, 'thongKeTrangThai']
        );
        Route::get('/tiep-don/thong-ke-trang-thai', [ThongKeController::class, 'trangThaiTiepDon']);
        Route::get('/tiep-don/thong-ke-loai', [ThongKeController::class, 'loaiTiepDon']);
        Route::get(
            'tiep-don/thong-ke-loai',
            [TiepDonController::class, 'thongKeLoaiTiepDon']
        );
        Route::put('/taikhoan/{id}/trang-thai', [App\Http\Controllers\TaiKhoanController::class, 'updateTrangThai']);
        Route::prefix('thong-ke')->group(function () {

            Route::get('/tong-quan', [ThongKeController::class, 'tongQuan']);

            Route::get('/doanh-thu', [ThongKeController::class, 'doanhThu']);

            Route::get('/benh-nhan', [ThongKeController::class, 'benhNhan']);

            Route::get('/thuoc-ban', [ThongKeController::class, 'thuocBan']);

            Route::get('/vat-tu', [ThongKeController::class, 'vatTu']);

            Route::get('/nhan-vien', [ThongKeController::class, 'nhanVien']);

        });
        Route::prefix('admin/vi-tien')->group(function () {
            Route::get('/', [GiaoDichViController::class, 'adminDanhSachGiaoDich']);
            Route::post('/xac-nhan/{id}', [GiaoDichViController::class, 'xacNhanThanhToan']);
            Route::post('/huy/{id}', [GiaoDichViController::class, 'huyGiaoDich']);
        });

        Route::get('/lich-lam-viec', [LichLamViecController::class, 'index']);
        Route::post('/lich-lam-viec/assign', [LichLamViecController::class, 'assign']);
        Route::post('/lich-lam-viec/update-cell', [LichLamViecController::class, 'updateCell']);
        Route::delete('/lich-lam-viec/{id}', [LichLamViecController::class, 'destroy']);
        Route::put('/diem-danh/admin/{id}', [DiemDanhController::class, 'adminUpdate']);

        Route::get('/dich-vu', [DichVuController::class, 'index']);
        Route::get('/dich-vu/{id}', [DichVuController::class, 'show']);
        Route::post('/dich-vu', [DichVuController::class, 'store']);
        Route::put('/dich-vu/{id}', [DichVuController::class, 'update']);
        Route::delete('/dich-vu/{id}', [DichVuController::class, 'destroy']);
    });
    Route::get('/dich-vu/tham-my',[DichVuController::class,'thamMy']);
    Route::get('/dich-vu/kham-tong-quat',[DichVuController::class,'khamTongQuat']);
    Route::get('/benh-nhan/lich-su-kham', [BenhNhanController::class, 'lichSuKham']);
    Route::get('/lich-su-kham', [TaiKhoanController::class, 'lichsukham']);
    Route::post('/dat-lich', [DatLichController::class, 'store']);
    Route::put('/dat-lich/doi-lich/{id}', [DatLichController::class, 'doiLich']);
    Route::put('/dat-lich/doi-dich-vu/{id}', [DatLichController::class, 'doiDichVu']);
    Route::put('/dat-lich/huy/{id}', [DatLichController::class, 'huyLich']);
    Route::get('/lich-hen-sap-toi', [TaiKhoanController::class, 'lichHenSapToi']);
    Route::get('lich-su-hoa-don-benh-nhan/{taiKhoanId}',[HoaDonController::class, 'getAllHoaDonTheoBenhNhan']);
    Route::get('/hoa-don/lich-su-hoa-don',[HoaDonController::class,'patientInvoices']);
    Route::get('/lich-dat-da-co-san', [DatLichController::class, 'getLichDaDat']);
    Route::prefix('vi-tien')->group(function () {
        Route::get('/', [GiaoDichViController::class, 'thongTinVi']);
        Route::get('/lich-su', [GiaoDichViController::class, 'lichSu']);
        Route::post('/nap-tien', [GiaoDichViController::class, 'taoNapTien']);
        Route::post('/thanh-toan', [GiaoDichViController::class, 'thanhToan']);
        Route::post('/rut-tien', [GiaoDichViController::class, 'rutTien']);
        Route::post('/da-chuyen-khoan/{id}', [GiaoDichViController::class, 'daChuyenKhoan']);
    });
});
