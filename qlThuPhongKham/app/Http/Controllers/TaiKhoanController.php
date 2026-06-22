<?php

namespace App\Http\Controllers;

use App\Models\DatLich;
use App\Models\HoSoCaNhan;
use App\Models\TaiKhoan;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;
use App\Models\Quyen;
class TaiKhoanController extends Controller
{
    /* =========================
    | LỊCH SỬ KHÁM
    ========================= */
    public function lichsukham(Request $request)
    {
        $user = $request->user();

        $lichsukham = DatLich::where(
            'benh_nhan_id',
            $user->id
        )
        ->orderBy('created_at', 'desc')
        ->get();

        return response()->json([
            'status' => 'success',
            'data' => $lichsukham
        ]);
    }

    /* =========================
    | ĐỔI MẬT KHẨU
    ========================= */
    public function resetPassword(Request $request)
    {
        try {

            $user = $request->user();

            $request->validate([

                'old_password' => 'required',

                'new_password' => [
                    'required',
                    'string',
                    'min:7',
                    'max:15',
                    'regex:/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{7,15}$/'
                ],

            ], [

                         'old_password.required' =>
                        'Vui lòng nhập mật khẩu cũ.',

                    'new_password.required' =>
                        'Vui lòng nhập mật khẩu mới.',

                    'new_password.min' =>
                        'Mật khẩu phải có ít nhất 8 ký tự.',

                    'new_password.max' =>
                        'Mật khẩu không được vượt quá 14 ký tự.',

                    'new_password.regex' =>
                        'Mật khẩu phải chứa ít nhất một chữ cái, một chữ số và một ký tự đặc biệt.',

                    'new_password.confirmed' =>
                        'Mật khẩu xác nhận không khớp.',
            ]);

            // Check mật khẩu cũ
            if (!Hash::check(
                $request->old_password,
                $user->password
            )) {

                return response()->json([
                    'status' => 'error',
                    'message' => 'Mật khẩu cũ không chính xác.'
                ], 400);
            }

            // Không cho trùng mật khẩu cũ
            if (Hash::check(
                $request->new_password,
                $user->password
            )) {

                return response()->json([
                    'status' => 'error',
                    'message' => 'Mật khẩu mới không được trùng mật khẩu cũ.'
                ], 400);
            }

            // Update password
            $user->password = bcrypt(
                $request->new_password
            );

            $user->save();

            return response()->json([
                'status' => 'success',
                'message' => 'Đổi mật khẩu thành công.'
            ]);

        } catch (\Illuminate\Validation\ValidationException $e) {

            return response()->json([
                'status' => 'error',
                'message' => $e->errors()
            ], 422);

        } catch (\Exception $e) {

            return response()->json([
                'status' => 'error',
                'message' => $e->getMessage()
            ], 500);
        }
    }

    /* =========================
    | LẤY THÔNG TIN USER HIỆN TẠI
    ========================= */
    public function me(Request $request)
    {
        $user = TaiKhoan::with([
            'HoSoCaNhan',
            'vaiTro'
        ])->find($request->user()->id);

        return response()->json([

            'id' =>
                $user->id,

            'username' =>
                $user->username,

            'email' =>
                $user->email,

            'vai_tro' =>
                $user->vaiTro->ten_vai_tro
                    ?? 'Thành viên',

            'avatar_url' =>

                $user->HoSoCaNhan->avatar

                ?? "https://i.pravatar.cc/150?u="
                    . $user->id,

            'ho_ten' =>
                $user->HoSoCaNhan->ho_ten ?? '',

            'so_dien_thoai' =>
                $user->HoSoCaNhan->so_dien_thoai ?? '',

            'ngay_sinh' =>
                $user->HoSoCaNhan->ngay_sinh ?? '',

            'gioi_tinh' =>
                $user->HoSoCaNhan->gioi_tinh ?? '',

            'dia_chi' =>
                $user->HoSoCaNhan->dia_chi ?? '',
        ]);
    }

    /* =========================
    | LỊCH HẸN SẮP TỚI
    ========================= */
    public function lichHenSapToi(Request $request)
    {
        $user = $request->user();

        $lichHen = DatLich::with([
            'bacSi',
            'dichVu'
        ])

        ->where(
            'benh_nhan_id',
            $user->id
        )

        ->orderBy('ngay_hen', 'asc')

        ->orderBy('gio_hen', 'asc')

        ->first();

        if (!$lichHen) {

            return response()->json([

                'status' => 'empty',

                'message' =>
                    'Chưa có lịch hẹn sắp tới'
            ]);
        }

        return response()->json([

            'status' => 'success',

            'data' => [

                'id' =>
                    $lichHen->id,

                'dich_vu' =>

                    optional(
                        $lichHen->dichVu
                    )->ten_dich_vu

                    ?? 'Khám răng',

                'ngay_hen' =>
                    $lichHen->ngay_hen,

                'gio_hen' =>
                    $lichHen->gio_hen,

                'bac_si' =>

                    optional(
                        $lichHen->bacSi
                    )->ho_ten

                    ?? 'Chưa cập nhật',
            ]
        ]);
    }

    /* =========================
    | UPDATE PROFILE
    ========================= */
    public function updateProfile(Request $request)
    {
        try {

            $user = $request->user();

            if ($request->has('email')) {

                $user->email =
                    $request->email;

                $user->save();
            }

            $hoSo = $user
                ->HoSoCaNhan()
                ->firstOrCreate([

                    'tai_khoan_id' =>
                        $user->id
                ]);

            if ($request->hasFile('avatar')) {

                if (
                    $hoSo->avatar &&
                    str_contains(
                        $hoSo->avatar,
                        'uploads/avatars'
                    )
                ) {

                    $oldPath = public_path(

                        str_replace(
                            url('/'),
                            '',
                            $hoSo->avatar
                        )
                    );

                    if (File::exists($oldPath)) {

                        File::delete($oldPath);
                    }
                }

                $file =
                    $request->file('avatar');

                $fileName =

                    'avatar_' .
                    $user->id .
                    '_' .
                    time() .
                    '.' .
                    $file->getClientOriginalExtension();

                $file->move(

                    public_path(
                        'uploads/avatars'
                    ),

                    $fileName
                );

                $hoSo->avatar =

                    url(
                        'uploads/avatars/' .
                        $fileName
                    );
            }

            $hoSo->ho_ten =
                $request->ho_ten;

            $hoSo->so_dien_thoai =
                $request->so_dien_thoai;

            $hoSo->ngay_sinh =
                $request->ngay_sinh;

            $hoSo->gioi_tinh =
                $request->gioi_tinh;

            $hoSo->dia_chi =
                $request->dia_chi;

            $hoSo->save();

            return response()->json([

                'status' => 'success',

                'message' =>
                    'Cập nhật thành công',

                'data' => [

                    'ho_ten' =>
                        $hoSo->ho_ten,

                    'email' =>
                        $user->email,

                    'avatar' =>
                        $hoSo->avatar,
                ]
            ]);

        } catch (\Exception $e) {

            return response()->json([

                'status' => 'error',

                'message' =>
                    $e->getMessage()
            ], 500);
        }
    }

    /* =========================
    | REGISTER
    ========================= */
    public function register(Request $request)
    {
        try {

           $request->validate([

                'username' =>
                    'required|unique:tai_khoan,username',

                'ho_ten' =>
                    'required|string|max:255',

                'email' =>
                    'required|email|unique:tai_khoan,email',

                'password' => [
                    'required',
                    'min:8',
                    'max:14',
                    'regex:/^[A-Z]/',
                    'regex:/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&]).+$/'
                ],

                'so_dien_thoai' =>
                    'required|regex:/^0\d{9}$/|unique:ho_so_ca_nhan,so_dien_thoai',

            ], [

                'username.unique' =>
                    'Tên đăng nhập đã được sử dụng.',

                'email.unique' =>
                    'Email đã được sử dụng.',

                'email.email' =>
                    'Email không đúng định dạng.',

                'password.min' =>
                    'Mật khẩu phải có ít nhất 8 ký tự.',

                'password.max' =>
                    'Mật khẩu không được vượt quá 14 ký tự.',

                'password.regex' =>
                    'Mật khẩu phải bắt đầu bằng chữ hoa và chứa chữ, số, ký tự đặc biệt.',

                'so_dien_thoai.regex' =>
                    'Số điện thoại không hợp lệ.',

                'so_dien_thoai.unique' =>
                    'Số điện thoại đã được sử dụng.',
            ]);

            $taikhoan = TaiKhoan::create([

                'username' =>
                    $request->username,

                'email' =>
                    $request->email,

                'password' =>
                    bcrypt($request->password),

                'vai_tro_id' => 6,
                'trang_thai'=>'hoat_dong',
            ]);

            HoSoCaNhan::create([

                'ho_ten' =>
                    $request->ho_ten,

                'so_dien_thoai' =>
                    $request->so_dien_thoai,

                'tai_khoan_id' =>
                    $taikhoan->id
            ]);

            return response()->json([

                'status' => 'success',

                'message' =>
                    'Đăng ký thành công',
                'data' => $taikhoan,
            ]);

        } catch (\Exception $e) {

            return response()->json([

                'status' => 'error',

                'message' =>
                    $e->getMessage()
            ], 500);
        }
    }
    public function GetAllTaiKhoan()
    {
        $taikhoan = TaiKhoan::all();
        return response()->json([
            'status' => 'success',
            'data' => $taikhoan
        ]);
    }


public function index()
{
    $taiKhoan = TaiKhoan::where(
        'id',
        '!=',
        Auth::id()
    )->get();

    return response()->json([
        'status' => 'success',
        'data' => $taiKhoan
    ]);
}

/**
 * THÊM TÀI KHOẢN
 */
public function store(Request $request)
{
    $taiKhoan = TaiKhoan::create([
        'username' => $request->username,
        'email' => $request->email,
        'password' => Hash::make($request->password ?? 'vd@2026'),
        'vai_tro_id' => $request->vai_tro_id,
        'trang_thai' => 'hoat_dong'
    ]);

    return response()->json([
        'status' => 'success',
        'message' => 'Thêm tài khoản thành công',
        'data' => $taiKhoan
    ]);
}

/**
 * SỬA TÀI KHOẢN
 */
public function update(Request $request, $id)
{
    $taiKhoan = TaiKhoan::find($id);

    if (!$taiKhoan) {
        return response()->json([
            'status' => 'error',
            'message' => 'Không tìm thấy tài khoản'
        ], 404);
    }

    $taiKhoan->update([
        'username' => $request->username ?? $taiKhoan->username,
        'email' => $request->email ?? $taiKhoan->email,
        'vai_tro_id' => $request->vai_tro_id ?? $taiKhoan->vai_tro_id
    ]);

    return response()->json([
        'status' => 'success',
        'message' => 'Cập nhật thành công',
        'data' => $taiKhoan
    ]);
}

/**
 * XOÁ TÀI KHOẢN
 */
public function destroy($id)
{
    $taiKhoan = TaiKhoan::find($id);

    if (!$taiKhoan) {
        return response()->json([
            'status' => 'error',
            'message' => 'Không tìm thấy tài khoản'
        ], 404);
    }

    $taiKhoan->update([
        'trang_thai' => 'vo_hieu_hoa'
    ]);

    return response()->json([
        'status' => 'success',
        'message' => 'Vô hiệu hóa tài khoản thành công'
    ]);
}

/**
 * RESET PASSWORD
 */
public function resetMatKhau($id)
{
    $taiKhoan = TaiKhoan::find($id);

    if (!$taiKhoan) {
        return response()->json([
            'status' => 'error',
            'message' => 'Không tìm thấy tài khoản'
        ], 404);
    }

    $taiKhoan->password = Hash::make('vd@2026');
    $taiKhoan->save();

    return response()->json([
        'status' => 'success',
        'message' => 'Reset mật khẩu thành công',
        'mat_khau_mac_dinh' => 'vd@2026'
    ]);
}
public function getQuyen($id)
{
    $taiKhoan = TaiKhoan::with('vaiTro.quyens')
        ->find($id);

    if (!$taiKhoan) {
        return response()->json([
            'message' => 'Không tìm thấy tài khoản'
        ], 404);
    }

    $quyenDangCo = $taiKhoan->vaiTro
        ->quyens
        ->pluck('id')
        ->toArray();

    $allQuyen = Quyen::all()->map(function ($q) use ($quyenDangCo) {
        return [
            'id' => $q->id,
            'ten_quyen' => $q->ten_quyen,
            'mo_ta' => $q->mo_ta,
            'assigned' => in_array(
                $q->id,
                $quyenDangCo
            )
        ];
    });

    return response()->json([
        'status' => 'success',
        'vai_tro_id' => $taiKhoan->vai_tro_id,
        'quyen' => $allQuyen
    ]);
}
public function capNhatQuyen(Request $request, $id)
{
    // 1. Validate dữ liệu đầu vào
    $request->validate([
        'vai_tro_id' => 'required|integer',
    ]);

    // 2. Tìm tài khoản
    $taiKhoan = TaiKhoan::find($id);
    if (!$taiKhoan) {
        return response()->json(['status' => 'error', 'message' => 'Không tìm thấy tài khoản'], 404);
    }

    // 3. Thực hiện update
    $taiKhoan->update([
        'vai_tro_id' => $request->vai_tro_id
    ]);

    // 4. Trả về kết quả JSON
    return response()->json([
        'status' => 'success',
        'message' => 'Cập nhật quyền thành công'
    ]);
}
public function updateTrangThai(Request $request, $id)
{
    $taiKhoan = TaiKhoan::find($id);

    if (!$taiKhoan) {
        return response()->json([
            'status' => 'error', 
            'message' => 'Không tìm thấy tài khoản'
        ], 404);
    }

    // Validate dữ liệu truyền lên
    $request->validate([
        'trang_thai' => 'required|in:hoat_dong,vo_hieu_hoa'
    ]);

    $taiKhoan->update([
        'trang_thai' => $request->trang_thai
    ]);

    return response()->json([
        'status' => 'success',
        'message' => 'Cập nhật trạng thái thành công'
    ]);
}
}