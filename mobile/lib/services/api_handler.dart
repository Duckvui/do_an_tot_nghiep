import 'dart:convert';
import 'token_storage.dart';
import 'package:http/http.dart' as http;

class ApiHandler {
  // 1. Tạo thực thể duy nhất (Singleton)
  static final ApiHandler _instance = ApiHandler._internal();
  factory ApiHandler() => _instance;
  ApiHandler._internal();

  // Cấu hình chung
  final String baseUrl = "http://10.0.2.2:8000/api";


  // Hàm lưu token sau khi login thành công
  Future<void> setToken(String token) => TokenStorage.write(token);

  // 2. Hàm cốt lõi để gọi API (Tái sử dụng cho mọi phương thức)
  Future<dynamic> request({
    required String endpoint,
    required String method,
    Map<String, dynamic>? body,
  }) async {
    final url = Uri.parse("$baseUrl/$endpoint");

    // Cấu hình Header dùng chung
    final token = await TokenStorage.read();
    final headers = {
      "Content-Type": "application/json",
      "Accept": "application/json",
      if (token != null) "Authorization": "Bearer $token",
    };

    http.Response response;

    // Tự động phân loại phương thức gọi
    try {
      if (method.toUpperCase() == "POST") {
        response = await http.post(url, headers: headers, body: jsonEncode(body));
      } else {
        response = await http.get(url, headers: headers);
      }

      return _processResponse(response);
    } catch (e) {
      throw Exception("Lỗi kết nối Server: $e");
    }
  }

  // 3. Hàm xử lý phản hồi tập trung
  dynamic _processResponse(http.Response response) {
    final data = jsonDecode(response.body);
    if (response.statusCode >= 200 && response.statusCode < 300) {
      return data;
    } else {
      throw Exception(data['message'] ?? "Có lỗi xảy ra");
    }
  }
}