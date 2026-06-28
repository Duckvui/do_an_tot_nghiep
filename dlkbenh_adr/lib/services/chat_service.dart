import '../model/message.dart';
import 'ApiService.dart'; // Đảm bảo đường dẫn file đúng

class ChatService {
  // Chỉ cần khởi tạo 1 lần ở đây, không dùng instance phức tạp
  static final ApiService _api = ApiService(); 

  static Future<List<dynamic>> getUsers({String keyword = ""}) async {
    // Truyền trực tiếp endpoint (ví dụ: 'chat/users')
    // Lưu ý: ApiService của bạn đang tự cộng thêm $baseUrl/ ở trong hàm get/post
    final res = await _api.get("chat/users?keyword=$keyword");
    return res ?? [];
  }

  static Future<List<Message>> getMessages(int userId) async {
    final res = await _api.get("chat/$userId");
    if (res == null) return [];
    return (res as List).map((e) => Message.fromJson(e)).toList();
  }

  static Future<bool> sendMessage({
    required int receiverId, 
    required String message
  }) async {
    final res = await _api.post("chat/send", {
      "receiver_id": receiverId,
      "message": message,
    });
    
    // Kiểm tra phản hồi (nếu API trả về Map)
    return res != null && (res['status'] != 'error');
  }

  static Future<void> markAsRead(int senderId) async {
    await _api.post("chat/read/$senderId", {});
  }
}