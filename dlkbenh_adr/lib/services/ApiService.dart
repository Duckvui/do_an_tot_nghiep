import 'package:dio/dio.dart';
import 'package:shared_preferences/shared_preferences.dart';

class ApiService {

  static const String baseUrl =
      "http://10.0.2.2:8000/api";

  final Dio _dio = Dio();

  ApiService() {

    _dio.interceptors.add(

      InterceptorsWrapper(

        onRequest: (options, handler) async {

          final prefs =
              await SharedPreferences.getInstance();

          String? token =
              prefs.getString('auth_token');

          if (token != null) {

            options.headers['Authorization'] =
                'Bearer $token';
          }

          options.headers['Accept'] =
              'application/json';

          return handler.next(options);
        },

        onError: (DioException e, handler) {

          if (e.response?.statusCode == 401) {

            print("Phiên đăng nhập hết hạn!");
          }

          return handler.next(e);
        },
      ),
    );
  }

  // ================= LOGIN =================

  Future<Map<String, dynamic>?> login(

    String username,
    String password,

  ) async {

    try {

      final response =
          await _dio.post(

        '$baseUrl/login',

        data: {

          'username': username,
          'password': password,
        },
      );

      if (response.statusCode == 200) {

        final data =
            response.data;

        final token =
            data['token'];

        final role =
            data['user']['vai_tro'];

        final userId =
            data['user']['id'];

        final prefs =
            await SharedPreferences.getInstance();

        await prefs.setString(
          'auth_token',
          token,
        );

        await prefs.setString(
          'role',
          role,
        );

        await prefs.setInt(
          'user_id',
          userId,
        );

        return data;
      }

    } on DioException catch (e) {

      _handleError(e);
    }

    return null;
  }

  // ================= GET =================

  Future<dynamic> get(
    String endpoint,
  ) async {

    try {

      final response =
          await _dio.get(
        '$baseUrl/$endpoint',
      );

      return response.data;

    } on DioException catch (e) {

      _handleError(e);

      return null;
    }
  }

  // ================= POST =================

  Future<dynamic> post(

    String endpoint,
    dynamic data,

  ) async {

    try {

      final response =
          await _dio.post(

        '$baseUrl/$endpoint',

        data: data,
      );

      return response.data;

    } on DioException catch (e) {

      _handleError(e);

      if (e.response != null) {

        return e.response!.data;
      }

      return {

        'status': 'error',
        'message': 'Lỗi kết nối hệ thống.'
      };
    }
  }

  // ================= REGISTER =================
    Future<Map<String, dynamic>?> register({

      required String username,
      required String password,
      required String email,
      required String hoTen,
      required String soDienThoai,

    }) async {

      try {

        final response =
            await _dio.post(

          '$baseUrl/tai-khoan/dang-ky',

          data: {

            'username': username,
            'password': password,
            'email': email,
            'ho_ten': hoTen,
            'so_dien_thoai': soDienThoai,
          },
        );

        return Map<String, dynamic>.from(
          response.data,
        );

      } on DioException catch (e) {

        _handleError(e);

        print("STATUS = ${e.response?.statusCode}");
        print("DATA = ${e.response?.data}");

        if (e.response != null &&
            e.response!.data != null) {

          return Map<String, dynamic>.from(
            e.response!.data,
          );
        }

        return {
          'status': 'error',
          'message': 'Lỗi kết nối hệ thống'
        };
      }
    }
  // ================= RESET PASSWORD =================

  Future<dynamic> resetPassword({

    required String oldPassword,
    required String newPassword,

  }) async {

    try {

      final response =
          await _dio.post(

        '$baseUrl/reset-password',

        data: {

          'old_password': oldPassword,
          'new_password': newPassword,
        },
      );

      return response.data;

    } on DioException catch (e) {

      _handleError(e);

      if (e.response != null) {

        return e.response!.data;
      }

      return {

        'status': 'error',
        'message': 'Lỗi kết nối hệ thống.'
      };
    }
  }

  // ================= LOGOUT =================

  Future<void> logout() async {

    try {

      await _dio.post(
        '$baseUrl/logout',
      );

    } catch (e) {

      print("Lỗi logout: $e");
    }

    final prefs =
        await SharedPreferences.getInstance();

    await prefs.remove('auth_token');

    await prefs.remove('role');

    await prefs.remove('user_id');
  }

  // ================= ERROR HANDLE =================

  void _handleError(
    DioException e,
  ) {

    print(
      "Lỗi API: "
      "${e.response?.data?['message'] ?? e.message}"
    );
  }
// ================= LỊCH HẸN SẮP TỚI =================

Future<dynamic> getUpcomingAppointment() async {

  try {

    final response =
        await _dio.get(

      '$baseUrl/lich-hen-sap-toi',
    );

    return response.data;

  } on DioException catch (e) {

    _handleError(e);

    if (e.response != null) {

      return e.response!.data;
    }

    return {

      'status': 'error',

      'message':
          'Lỗi kết nối hệ thống.'
    };
  }
}
}