import 'dart:async';
import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../../model/message.dart';
import '../../services/chat_service.dart';

class ChatScreen extends StatefulWidget {
  final int receiverId;
  final String receiverName;

  const ChatScreen({
    super.key,
    required this.receiverId,
    required this.receiverName,
  });

  @override
  State<ChatScreen> createState() => _ChatScreenState();
}

class _ChatScreenState extends State<ChatScreen> {
  final TextEditingController messageController = TextEditingController();
  final ScrollController scrollController = ScrollController();

  List<Message> messages = [];
  bool loading = true;
  Timer? timer;
  int currentUserId = 0;

  @override
  void initState() {
    super.initState();
    init();
  }

  Future<void> init() async {
    // TỐI ƯU 1: Kích hoạt gọi API lấy tin nhắn NGAY LẬP TỨC
    // Không cần dùng chữ 'await' ở đây để code chạy tiếp xuống dưới
    final fetchMessagesFuture = loadMessages(); 
    
    // Trong lúc đợi API trả về, tranh thủ lấy thông tin từ SharedPreferences
    final prefs = await SharedPreferences.getInstance();
    final savedUserId = prefs.getInt("user_id");

    if (savedUserId != null) {
      currentUserId = savedUserId;
      // Bây giờ mới đợi API hoàn thành (nếu API chạy nhanh hơn thì nó đã xong rồi)
      await fetchMessagesFuture; 
      startPolling();
    } else {
      setState(() {
        loading = false;
      });
      debugPrint("Không tìm thấy thông tin user, vui lòng đăng nhập lại.");
      // Navigator.of(context).pushReplacementNamed('/login');
    }
  }

  void startPolling() {
    timer = Timer.periodic(
      const Duration(seconds: 3),
      (timer) async {
        await loadMessages();
      },
    );
  }

  Future<void> loadMessages() async {
    try {
      final data = await ChatService.getMessages(widget.receiverId);
      bool changed = false;

      if (messages.length != data.length) {
        changed = true;
      } else if (messages.isNotEmpty &&
          data.isNotEmpty &&
          // Vì lát nữa list messages bị đảo ngược (reverse), nên tin mới nhất nằm ở first
          messages.first.id != data.last.id) { 
        changed = true;
      }

      if (changed || loading) {
        setState(() {
          // TỐI ƯU 2: Đảo ngược danh sách dữ liệu từ API
          messages = data.reversed.toList(); 
          loading = false;
        });
        // Hàm scrollBottom() đã bị xóa vì không còn cần thiết nữa!
      }
    } catch (e) {
      debugPrint("Lỗi tải tin nhắn: $e");
      setState(() {
        loading = false;
      });
    }
  }

Future<void> sendMessage() async {
    if (messageController.text.trim().isEmpty) return;

    final text = messageController.text;
    messageController.clear();

    // 1. Tự tạo một "tin nhắn giả" ngay trên điện thoại
    final tempMessage = Message(
      id: DateTime.now().millisecondsSinceEpoch, 
      senderId: currentUserId,
      receiverId: widget.receiverId,
      message: text,
      createdAt: DateTime.now(),
      isRead: false, // Thêm tham số này vào (nếu kiểu dữ liệu của bạn là int thì để là 0)
    );

    // 2. Nhét ngay vào đầu danh sách và vẽ lại màn hình LẬP TỨC
    setState(() {
      messages.insert(0, tempMessage);
    });

    // ... (Phần code ở dưới giữ nguyên)
    // 3. Âm thầm gửi dữ liệu lên server ở dưới nền
    final ok = await ChatService.sendMessage(
      receiverId: widget.receiverId,
      message: text,
    );

    if (ok) {
      loadMessages(); 
    } else {
      debugPrint("Gửi tin nhắn thất bại");
    }
  }

  @override
  void dispose() {
    timer?.cancel();
    messageController.dispose();
    scrollController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text(widget.receiverName),
        centerTitle: true,
      ),
      body: loading
          ? const Center(
              child: CircularProgressIndicator(),
            )
          : Column(
              children: [
                Expanded(
                  child: ListView.builder(
                    // TỐI ƯU 3: Bật tính năng reverse cho ListView
                    // Danh sách sẽ tự động vẽ từ dưới lên trên cực nhanh
                    reverse: true, 
                    controller: scrollController,
                    padding: const EdgeInsets.all(12),
                    itemCount: messages.length,
                    itemBuilder: (context, index) {
                      final msg = messages[index];
                      final isMe = msg.senderId == currentUserId;

                      return Align(
                        alignment: isMe ? Alignment.centerRight : Alignment.centerLeft,
                        child: Container(
                          margin: const EdgeInsets.only(bottom: 10),
                          padding: const EdgeInsets.symmetric(
                            horizontal: 14,
                            vertical: 10,
                          ),
                          constraints: BoxConstraints(
                            maxWidth: MediaQuery.of(context).size.width * 0.7,
                          ),
                          decoration: BoxDecoration(
                            color: isMe ? Colors.blue : Colors.grey.shade300,
                            borderRadius: BorderRadius.only(
                              topLeft: const Radius.circular(18),
                              topRight: const Radius.circular(18),
                              bottomLeft: Radius.circular(isMe ? 18 : 4),
                              bottomRight: Radius.circular(isMe ? 4 : 18),
                            ),
                          ),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                msg.message,
                                style: TextStyle(
                                  color: isMe ? Colors.white : Colors.black,
                                  fontSize: 16,
                                ),
                              ),
                              const SizedBox(height: 4),
                              Align(
                                alignment: Alignment.bottomRight,
                                child: Text(
                                  msg.createdAt == null
                                      ? ""
                                      : "${msg.createdAt!.hour.toString().padLeft(2, '0')}:${msg.createdAt!.minute.toString().padLeft(2, '0')}",
                                  style: TextStyle(
                                    color: isMe ? Colors.white70 : Colors.black54,
                                    fontSize: 11,
                                  ),
                                ),
                              ),
                            ],
                          ),
                        ),
                      );
                    },
                  ),
                ),
                Container(
                  padding: const EdgeInsets.all(10),
                  decoration: const BoxDecoration(
                    color: Colors.white,
                    boxShadow: [
                      BoxShadow(
                        blurRadius: 5,
                        color: Colors.black12,
                      )
                    ],
                  ),
                  child: SafeArea(
                    child: Row(
                      children: [
                        Expanded(
                          child: TextField(
                            controller: messageController,
                            minLines: 1,
                            maxLines: 5,
                            decoration: InputDecoration(
                              hintText: "Nhập tin nhắn...",
                              border: OutlineInputBorder(
                                borderRadius: BorderRadius.circular(30),
                              ),
                              contentPadding: const EdgeInsets.symmetric(
                                horizontal: 20,
                              ),
                            ),
                            onSubmitted: (_) {
                              sendMessage();
                            },
                          ),
                        ),
                        const SizedBox(width: 10),
                        CircleAvatar(
                          radius: 24,
                          backgroundColor: Colors.blue,
                          child: IconButton(
                            onPressed: sendMessage,
                            icon: const Icon(
                              Icons.send,
                              color: Colors.white,
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              ],
            ),
    );
  }
}