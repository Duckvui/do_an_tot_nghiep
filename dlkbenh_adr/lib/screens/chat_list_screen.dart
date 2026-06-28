import 'package:flutter/material.dart';

import '../../services/chat_service.dart';
import 'chat_screen.dart';

class ChatListScreen extends StatefulWidget {
  const ChatListScreen({super.key});

  @override
  State<ChatListScreen> createState() => _ChatListScreenState();
}

class _ChatListScreenState extends State<ChatListScreen> {

  final TextEditingController searchController =
      TextEditingController();

  List<dynamic> users = [];

  bool loading = true;

  @override
  void initState() {
    super.initState();

    loadUsers();
  }

  Future<void> loadUsers() async {

    try {

      final data = await ChatService.getUsers(
        keyword: searchController.text,
      );

      setState(() {

        users = data;

        loading = false;

      });

    } catch (e) {

      print(e);

      setState(() {

        loading = false;

      });

    }

  }

  @override
  Widget build(BuildContext context) {

    return Scaffold(

      appBar: AppBar(

        title: const Text("Tin nhắn"),

        centerTitle: true,

      ),

      body: Column(

        children: [

          Padding(

            padding: const EdgeInsets.all(10),

            child: TextField(

              controller: searchController,

              decoration: InputDecoration(

                hintText: "Tìm kiếm...",

                prefixIcon: const Icon(Icons.search),

                suffixIcon: IconButton(

                  icon: const Icon(Icons.refresh),

                  onPressed: loadUsers,

                ),

                border: OutlineInputBorder(

                  borderRadius:
                      BorderRadius.circular(30),

                ),

              ),

              onSubmitted: (_) {

                loadUsers();

              },

            ),

          ),

          Expanded(

            child: loading

                ? const Center(

                    child:
                        CircularProgressIndicator(),

                  )

                : RefreshIndicator(

                    onRefresh: loadUsers,

                    child: ListView.builder(

                      itemCount: users.length,

                      itemBuilder: (_, index) {

                        final user = users[index];

                        return ListTile(

                          leading: CircleAvatar(

                            radius: 25,

                            child: Text(

                              user["username"]

                                  .substring(0, 1)

                                  .toUpperCase(),

                            ),

                          ),

                          title: Text(

                            user["username"],

                            style: const TextStyle(

                              fontWeight:
                                  FontWeight.bold,

                            ),

                          ),

                          subtitle: Text(

                            user["last_message"] ??
                                "Bắt đầu trò chuyện",

                            maxLines: 1,

                            overflow:
                                TextOverflow.ellipsis,

                          ),

                          trailing: const Icon(

                            Icons.chevron_right,

                          ),

                          onTap: () {

                            Navigator.push(

                              context,

                              MaterialPageRoute(

                                builder: (_) =>

                                    ChatScreen(

                                  receiverId:
                                      user["id"],

                                  receiverName:
                                      user["username"],

                                ),

                              ),

                            );

                          },

                        );

                      },

                    ),

                  ),

          ),

        ],

      ),

    );

  }

}