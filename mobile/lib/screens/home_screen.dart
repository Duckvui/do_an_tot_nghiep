
import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';
import '../services/ApiService.dart';
import 'medical_history_screen.dart';
import 'login_screen.dart';
import 'profile_screen.dart';
import 'book_appointment_screen.dart';
import 'wallet_screen.dart';
import 'change_password_screen.dart';
import 'invoice_screen.dart';
import '../services/medical_history_service.dart';
import '../model/bac_si.dart';
import '../services/book_appointment_service.dart';
import 'sevices_screen.dart';
import 'chat_list_screen.dart';
import 'chat_screen.dart';
class DentalHomeScreen extends StatefulWidget {
  const DentalHomeScreen({super.key});

  @override
  State<DentalHomeScreen> createState() =>
      _DentalHomeScreenState();
}

class _DentalHomeScreenState
    extends State<DentalHomeScreen> {
  
  final ApiService _apiService =
      ApiService();

  Map<String, dynamic>? lichHen;

  bool isLoading = true;

  @override
  void initState() {
    super.initState();
    loadLichHen();
    loadBacSi();
  }

  Future<void> loadLichHen() async {

    final prefs =
        await SharedPreferences.getInstance();

    print(
      "USER ID: ${prefs.getInt('user_id')}"
    );

    final result =
        await _apiService
            .getUpcomingAppointment();

    print("API RESULT: $result");

    if (!mounted) return;

    if (result != null &&
        result['status'] == 'success') {

      setState(() {

        lichHen = result['data'];

        isLoading = false;
      });

    } else {

      setState(() {

        lichHen = null;

        isLoading = false;
      });
    }
  }
  List<BacSiModel> dsBacSi = [];
  Future<void> loadBacSi() async {

  await LichSuKhamService.loadBacSi();

  if (!mounted) return;

  setState(() {

    dsBacSi =
        LichSuKhamService.dsBacSi;
  });
  }
  Future<void> _handleLogout(
      BuildContext context) async {

    try {
      await _apiService.logout();
    } catch (_) {
      if (!context.mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Không thể đăng xuất. Vui lòng kiểm tra kết nối và thử lại.')),
      );
      return;
    }

    if (!context.mounted) return;

    Navigator.of(context).pushAndRemoveUntil(

      MaterialPageRoute(

        builder: (context) =>
            const LoginScreen(),
      ),

      (Route<dynamic> route) => false,
    );
  }

  Widget bannerItem(
    String image,
    String title,
    String subtitle,
  ) {

    return Container(

      margin:
          const EdgeInsets.symmetric(
              horizontal: 16),

      decoration: BoxDecoration(

        borderRadius:
            BorderRadius.circular(30),

        boxShadow: [

          BoxShadow(

            color:
                Colors.black.withOpacity(0.08),

            blurRadius: 18,

            offset: const Offset(0, 8),
          ),
        ],
      ),

      child: ClipRRect(

        borderRadius:
            BorderRadius.circular(30),

        child: Stack(

          children: [

            Image.network(

              image,

              height: 210,

              width: double.infinity,

              fit: BoxFit.cover,
            ),

            Container(

              height: 210,

              decoration: BoxDecoration(

                gradient: LinearGradient(

                  colors: [

                    Colors.black
                        .withOpacity(0.55),

                    Colors.transparent,
                  ],

                  begin:
                      Alignment.bottomCenter,

                  end: Alignment.topCenter,
                ),
              ),
            ),

            Positioned(

              left: 22,
              bottom: 22,

              child: Column(

                crossAxisAlignment:
                    CrossAxisAlignment.start,

                children: [

                  Text(

                    title,

                    style: const TextStyle(

                      color: Colors.white,

                      fontSize: 24,

                      fontWeight:
                          FontWeight.bold,
                    ),
                  ),

                  const SizedBox(height: 6),

                  Text(

                    subtitle,

                    style: const TextStyle(

                      color: Colors.white70,

                      fontSize: 14,
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {

    return Scaffold(

      backgroundColor:
          const Color(0xffF4F7FC),

      body: SafeArea(

        child: SingleChildScrollView(

          physics:
              const BouncingScrollPhysics(),

          child: Column(

            children: [

              // HEADER
              Padding(

                padding:
                    const EdgeInsets.fromLTRB(
                        18,
                        12,
                        18,
                        18),

                child: Row(

                  mainAxisAlignment:
                      MainAxisAlignment
                          .spaceBetween,

                  children: [

                    Row(

                      children: [

                        Container(

                          width: 52,
                          height: 52,

                          decoration:
                              BoxDecoration(

                            gradient:
                                const LinearGradient(

                              colors: [

                                Color(0xff4FACFE),

                                Color(0xff00C6FB),
                              ],
                            ),

                            borderRadius:
                                BorderRadius
                                    .circular(
                                        18),
                          ),

                          child: const Icon(

                            Icons
                                .medical_services,

                            color: Colors.white,

                            size: 28,
                          ),
                        ),

                        const SizedBox(width: 14),

                        const Column(

                          crossAxisAlignment:
                              CrossAxisAlignment
                                  .start,

                          children: [

                            Text(

                              "Xin chào 👋",

                              style: TextStyle(

                                color:
                                    Colors.grey,

                                fontSize: 13,
                              ),
                            ),

                            SizedBox(height: 4),

                            Text(

                              "Nha Khoa DV",

                              style: TextStyle(

                                fontWeight:
                                    FontWeight
                                        .bold,

                                fontSize: 19,
                              ),
                            ),
                          ],
                        ),
                      ],
                    ),

                    Row(

                      children: [

                        Container(

                          padding:
                              const EdgeInsets.all(
                                  11),

                          decoration:
                              BoxDecoration(

                            color: Colors.white,

                            borderRadius:
                                BorderRadius
                                    .circular(
                                        16),

                            boxShadow: [

                              BoxShadow(

                                color: Colors
                                    .black
                                    .withOpacity(
                                        0.04),

                                blurRadius: 12,

                                offset:
                                    const Offset(
                                        0,
                                        5),
                              ),
                            ],
                          ),

                          child: const Icon(
                            Icons
                                .notifications_none,
                          ),
                        ),

                        const SizedBox(
                            width: 10),

                        Container(

                          decoration:
                              BoxDecoration(

                            color: Colors.white,

                            borderRadius:
                                BorderRadius
                                    .circular(
                                        16),

                            boxShadow: [

                              BoxShadow(

                                color: Colors
                                    .black
                                    .withOpacity(
                                        0.04),

                                blurRadius: 12,

                                offset:
                                    const Offset(
                                        0,
                                        5),
                              ),
                            ],
                          ),

                          child:
                              PopupMenuButton<
                                  String>(

                            padding:
                                EdgeInsets.zero,

                            icon:
                                const Padding(

                              padding:
                                  EdgeInsets.all(
                                      6),

                              child:
                                  CircleAvatar(

                                radius: 18,

                                backgroundColor:
                                    Color(
                                        0xff4A90E2),

                                child: Icon(

                                  Icons.person,

                                  color: Colors
                                      .white,

                                  size: 20,
                                ),
                              ),
                            ),

                            onSelected:
                                (value) {

                              if (value ==
                                  'profile') {

                                Navigator.push(

                                  context,

                                  MaterialPageRoute(

                                    builder:
                                        (context) =>
                                            const ProfileScreen(),
                                  ),
                                );

                              } else if (
                                  value ==
                                      'change_password') {

                                Navigator.push(

                                  context,

                                  MaterialPageRoute(

                                    builder:
                                        (context) =>
                                            const ChangePasswordScreen(),
                                  ),
                                );

                              } else if (
                                  value ==
                                      'logout') {

                                _handleLogout(
                                    context);
                              }
                            },

                            itemBuilder:
                                (BuildContext
                                        context) =>
                                    [

                              const PopupMenuItem(

                                value:
                                    'profile',

                                child: Text(
                                    'Thông tin cá nhân'),
                              ),

                              const PopupMenuItem(

                                value:
                                    'change_password',

                                child: Text(
                                    'Đổi mật khẩu'),
                              ),

                              const PopupMenuItem(

                                value:
                                    'logout',

                                child: Text(

                                  'Đăng xuất',

                                  style:
                                      TextStyle(
                                    color:
                                        Colors.red,
                                  ),
                                ),
                              ),
                            ],
                          ),
                        ),
                      ],
                    ),
                  ],
                ),
              ),

              // BANNER
              SizedBox(

                height: 210,

                child: PageView(

                  children: [

                    bannerItem(

                      'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80',

                      'Đặt lịch nhanh',

                      'Tiện lợi mọi lúc',
                    ),

                    bannerItem(

                      'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80',

                      'Bác sĩ chuyên môn cao',

                      'An toàn và uy tín',
                    ),

                    bannerItem(

                      'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=800&q=80',

                      'Chăm sóc tận tình',

                      'Nụ cười hoàn hảo',
                    ),
                  ],
                ),
              ),

              const SizedBox(height: 28),

              // MENU
              Container(

                margin:
                    const EdgeInsets.symmetric(
                        horizontal: 16),

                padding:
                    const EdgeInsets.all(22),

                decoration: BoxDecoration(

                  color: Colors.white,

                  borderRadius:
                      BorderRadius.circular(
                          28),

                  boxShadow: [

                    BoxShadow(

                      color: Colors.black
                          .withOpacity(0.04),

                      blurRadius: 18,

                      offset:
                          const Offset(0, 8),
                    ),
                  ],
                ),

                child: GridView.count(

                  crossAxisCount: 3,

                  shrinkWrap: true,

                  physics:
                      const NeverScrollableScrollPhysics(),

                  childAspectRatio: 0.9,

                  crossAxisSpacing: 18,

                  mainAxisSpacing: 18,

                  children: [

                    homeCard(

                      Icons.calendar_month,

                      "Đặt lịch",

                      () {

                        Navigator.push(

                          context,

                          MaterialPageRoute(

                            builder: (context) =>
                                const BookAppointmentScreen(),
                          ),
                        );
                      },
                    ),

                    homeCard(

                      Icons.history,

                      "Lịch sử",

                      () {

                        Navigator.push(

                          context,

                          MaterialPageRoute(

                            builder: (context) =>
                                const MedicalHistoryScreen(),
                          ),
                        );
                      },
                    ),

                    homeCard(

                      Icons.wallet,

                      "Ví tiền",

                      () {

                        Navigator.push(

                          context,

                          MaterialPageRoute(

                            builder: (context) =>
                                const WalletScreen(),
                          ),
                        );
                      },
                    ),
                    homeCard(

  Icons.receipt_long,

  "Hóa đơn",

  () {

    Navigator.push(

      context,

      MaterialPageRoute(

        builder: (context) =>
            const InvoiceScreen(),
      ),
    );
  },
),
                    homeCard(
                      Icons.local_offer,
                      "Dịch vụ",
                      () {

                        Navigator.push(

                          context,

                          MaterialPageRoute(

                            builder: (context) =>
                                const ServiceScreen(),
                          ),
                        );
                      },
                    ),
                homeCard(
                  Icons.chat_bubble_outline,
                  "Tin nhắn",
                  () {
                    Navigator.push(
                      context,
                      MaterialPageRoute(
                        builder: (_) => const ChatListScreen(),
                      ),
                    );
                  },
                    ),
                  ],
                ),
              ),

              const SizedBox(height: 28),

              // LỊCH HẸN
              Padding(

                padding:
                    const EdgeInsets.symmetric(
                        horizontal: 16),

                child: Container(

                  width: double.infinity,

                  padding:
                      const EdgeInsets.all(
                          22),

                  decoration: BoxDecoration(

                    color: Colors.white,

                    borderRadius:
                        BorderRadius.circular(
                            28),

                    boxShadow: [

                      BoxShadow(

                        color: Colors.black
                            .withOpacity(
                                0.04),

                        blurRadius: 18,

                        offset:
                            const Offset(
                                0,
                                8),
                      ),
                    ],
                  ),

                  child: isLoading

                      ? const Center(
                          child:
                              CircularProgressIndicator(),
                        )

                      : lichHen == null

                          ? const Text(
                              "Chưa có lịch hẹn sắp tới",
                            )

                          : Column(

                              crossAxisAlignment:
                                  CrossAxisAlignment
                                      .start,

                              children: [

                                const Text(

                                  'Lịch hẹn sắp tới',

                                  style:
                                      TextStyle(

                                    fontSize:
                                        19,

                                    fontWeight:
                                        FontWeight
                                            .bold,
                                  ),
                                ),

                                const SizedBox(
                                    height: 18),

                                Row(

                                  children: [

                                    Container(

                                      width: 60,
                                      height: 60,

                                      decoration:
                                          BoxDecoration(

                                        gradient:
                                            const LinearGradient(

                                          colors: [

                                            Color(
                                                0xff4FACFE),

                                            Color(
                                                0xff00C6FB),
                                          ],
                                        ),

                                        borderRadius:
                                            BorderRadius.circular(
                                                20),
                                      ),

                                      child:
                                          const Icon(

                                        Icons
                                            .calendar_month,

                                        color:
                                            Colors.white,

                                        size: 30,
                                      ),
                                    ),

                                    const SizedBox(
                                        width:
                                            16),

                                    Expanded(

                                      child:
                                          Column(

                                        crossAxisAlignment:
                                            CrossAxisAlignment
                                                .start,

                                        children: [

                                          Text(

                                            lichHen![
                                                    'dich_vu']
                                                .toString(),

                                            style:
                                                const TextStyle(

                                              fontWeight:
                                                  FontWeight.bold,

                                              fontSize:
                                                  17,
                                            ),
                                          ),

                                          const SizedBox(
                                              height:
                                                  5),

                                          Text(
                                            "${lichHen!['gio_hen']} - ${lichHen!['ngay_hen']}",
                                          ),

                                          const SizedBox(
                                              height:
                                                  2),

                                          Text(
                                            "BS. ${lichHen!['bac_si']}",
                                          ),
                                        ],
                                      ),
                                    ),
                                  ],
                                ),
                              ],
                            ),
                ),
              ),

              const SizedBox(height: 28),

              // BÁC SĨ
              Padding(

                padding:
                    const EdgeInsets.symmetric(
                        horizontal: 16),

                child: Column(

                  crossAxisAlignment:
                      CrossAxisAlignment.start,
                  children: [

                            const Row(

                              mainAxisAlignment:
                                  MainAxisAlignment
                                      .spaceBetween,

                              children: [

                                Text(

                                  "Bác sĩ nổi bật",

                                  style: TextStyle(

                                    fontSize: 20,

                                    fontWeight:
                                        FontWeight.bold,
                                  ),
                                ),
                              ],
                            ),

                            const SizedBox(height: 14),

                            dsBacSi.isEmpty

                                ? const Center(

                                    child:
                                        CircularProgressIndicator(),
                                  )

                                : Column(

                                    children: [

                                      ...List.generate(

                                        dsBacSi.length,

                                        (index) {

                                          final bs =
                                              dsBacSi[index];

                                          return doctorCard(

                                                          "BS. ${bs.hoTen}",

                                                          bs.chuyenKhoa ??
                                                              "Bác sĩ nha khoa",

                                                          () {

                                                            showDialog(

                                                              context: context,

                                                              builder: (_) {

                                                                return AlertDialog(

                                                                  title: Text(
                                                                    "BS. ${bs.hoTen}",
                                                                  ),

                                                                  content: Column(

                                                                    mainAxisSize:
                                                                        MainAxisSize.min,

                                                                    crossAxisAlignment:
                                                                        CrossAxisAlignment.start,

                                                                    children: [

                                                                      Text(
                                                                        "Chuyên khoa: ${bs.chuyenKhoa ?? 'Nha khoa'}",
                                                                      ),

                                                                      const SizedBox(height: 10),

                                                                      Text(
                                                                        "Thông tin bác sĩ",
                                                                      ),
                                                                    ],
                                                                  ),

                                                                  actions: [

                                                                    TextButton(

                                                                      onPressed: () {

                                                                        Navigator.pop(context);
                                                                      },

                                                                      child: const Text(
                                                                        "Đóng",
                                                                      ),
                                                                    ),
                                                                  ],
                                                                );
                                                              },
                                                            );
                                                          },
                                                        );
                                        },
                                      ),
                                    ],
                                  ),
                          ],
                        ),
                      ),

              const SizedBox(height: 35),
              
            ],
          ),
        ),
      ),
    );
  }

  Widget homeCard(
    IconData icon,
    String title,
    VoidCallback onTap,
  ) {

    return GestureDetector(

      onTap: onTap,

      child: Column(

        children: [

          Container(

            width: 62,
            height: 62,

            decoration: BoxDecoration(

              gradient:
                  const LinearGradient(

                colors: [

                  Color(0xff4FACFE),

                  Color(0xff00C6FB),
                ],
              ),

              borderRadius:
                  BorderRadius.circular(22),

              boxShadow: [

                BoxShadow(

                  color: const Color(
                          0xff4FACFE)
                      .withOpacity(0.35),

                  blurRadius: 12,

                  offset:
                      const Offset(0, 5),
                ),
              ],
            ),

            child: Icon(

              icon,

              color: Colors.white,

              size: 30,
            ),
          ),

          const SizedBox(height: 12),

          Text(

            title,

            textAlign: TextAlign.center,

            style: const TextStyle(

              fontSize: 13,

              fontWeight:
                  FontWeight.w600,
            ),
          ),
        ],
      ),
    );
  }

  Widget doctorCard(
    String name,
    String job,
    VoidCallback onTap,
  ) {

    return Container(

      margin:
          const EdgeInsets.only(
              bottom: 14),

      padding:
          const EdgeInsets.all(16),

      decoration: BoxDecoration(

        color: Colors.white,

        borderRadius:
            BorderRadius.circular(24),

        boxShadow: [

          BoxShadow(

            color:
                Colors.black.withOpacity(0.04),

            blurRadius: 16,

            offset: const Offset(0, 6),
          ),
        ],
      ),

      child: Row(

        children: [

          Container(

            width: 58,
            height: 58,

            decoration: BoxDecoration(

              gradient:
                  const LinearGradient(

                colors: [

                  Color(0xff4FACFE),

                  Color(0xff00C6FB),
                ],
              ),

              borderRadius:
                  BorderRadius.circular(18),
            ),

            child: const Icon(

              Icons.person,

              color: Colors.white,

              size: 30,
            ),
          ),

          const SizedBox(width: 16),

          Expanded(

            child: Column(

              crossAxisAlignment:
                  CrossAxisAlignment.start,

              children: [

                Text(

                  name,

                  style: const TextStyle(

                    fontWeight:
                        FontWeight.bold,

                    fontSize: 16,
                  ),
                ),

                const SizedBox(height: 5),

                Text(

                  job,

                  style: TextStyle(

                    color:
                        Colors.grey.shade600,
                  ),
                ),
              ],
            ),
          ),

          const Icon(

            Icons.arrow_forward_ios,

            size: 16,

            color: Colors.grey,
          ),
        ],
      ),
    );
  }
}
