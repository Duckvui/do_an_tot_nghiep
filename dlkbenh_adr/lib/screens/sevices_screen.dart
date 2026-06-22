
import 'package:flutter/material.dart';

class ServiceScreen extends StatelessWidget {

  const ServiceScreen({super.key});

  @override
  Widget build(BuildContext context) {

    return Scaffold(

      backgroundColor:
          const Color(0xffF4F7FC),

      appBar: AppBar(

        elevation: 0,

        backgroundColor:
            Colors.transparent,

        centerTitle: true,

        title: const Text(

          "Dịch vụ nha khoa",

          style: TextStyle(

            color: Colors.black,

            fontWeight:
                FontWeight.bold,
          ),
        ),

        iconTheme:
            const IconThemeData(

          color: Colors.black,
        ),
      ),

      body: SingleChildScrollView(

        padding:
            const EdgeInsets.all(16),

        child: Column(

          children: [

            serviceCard(

              "Niềng răng",

              "Giải pháp chỉnh nha hiện đại giúp răng đều đẹp.",

              Icons.auto_fix_high,

              const Color(0xff4FACFE),
            ),

            serviceCard(

              "Răng sứ",

              "Khôi phục thẩm mỹ và chức năng ăn nhai.",

              Icons.mood,

              const Color(0xff43E97B),
            ),

            serviceCard(

              "Implant",

              "Cấy ghép răng hiện đại, an toàn và bền chắc.",

              Icons.medical_services,

              const Color(0xffFA709A),
            ),

            serviceCard(

              "Tẩy trắng",

              "Giúp răng trắng sáng tự nhiên.",

              Icons.clean_hands,

              const Color(0xffF6D365),
            ),

            serviceCard(

              "Lấy cao răng",

              "Loại bỏ mảng bám và bảo vệ nướu.",

              Icons.health_and_safety,

              const Color(0xffA18CD1),
            ),

            serviceCard(

              "Khám tổng quát",

              "Kiểm tra sức khỏe răng miệng định kỳ.",

              Icons.monitor_heart,

              const Color(0xffFF9A9E),
            ),
          ],
        ),
      ),
    );
  }

  Widget serviceCard(
    String title,
    String description,
    IconData icon,
    Color color,
  ) {

    return GestureDetector(

      onTap: () {

        // TODO:
        // chuyển sang trang chi tiết dịch vụ
      },

      child: Container(

        margin:
            const EdgeInsets.only(
                bottom: 18),

        padding:
            const EdgeInsets.all(20),

        decoration: BoxDecoration(

          gradient: LinearGradient(

            colors: [

              color,

              color.withOpacity(0.75),
            ],

            begin: Alignment.topLeft,

            end: Alignment.bottomRight,
          ),

          borderRadius:
              BorderRadius.circular(28),

          boxShadow: [

            BoxShadow(

              color:
                  color.withOpacity(0.3),

              blurRadius: 16,

              offset:
                  const Offset(0, 8),
            ),
          ],
        ),

        child: Row(

          children: [

            Container(

              padding:
                  const EdgeInsets.all(16),

              decoration: BoxDecoration(

                color:
                    Colors.white.withOpacity(0.2),

                borderRadius:
                    BorderRadius.circular(20),
              ),

              child: Icon(

                icon,

                color: Colors.white,

                size: 34,
              ),
            ),

            const SizedBox(width: 18),

            Expanded(

              child: Column(

                crossAxisAlignment:
                    CrossAxisAlignment.start,

                children: [

                  Text(

                    title,

                    style: const TextStyle(

                      color: Colors.white,

                      fontSize: 22,

                      fontWeight:
                          FontWeight.bold,
                    ),
                  ),

                  const SizedBox(height: 8),

                  Text(

                    description,

                    style: const TextStyle(

                      color: Colors.white70,

                      fontSize: 14,
                    ),
                  ),
                ],
              ),
            ),

            const Icon(

              Icons.arrow_forward_ios,

              color: Colors.white,

              size: 18,
            ),
          ],
        ),
      ),
    );
  }
}