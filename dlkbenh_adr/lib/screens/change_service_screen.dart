
import 'package:flutter/material.dart';

import '../../model/dat_lich.dart';
import '../../model/dich_vu.dart';
import '../../model/bac_si.dart';

import '../../services/book_appointment_service.dart';
import '../../services/medical_history_service.dart';

class ChangeServiceScreen
    extends StatefulWidget {

  final DatLichModel datLich;

  const ChangeServiceScreen({
    super.key,
    required this.datLich,
  });

  @override
  State<ChangeServiceScreen>
      createState() =>
      _ChangeServiceScreenState();
}

class _ChangeServiceScreenState
    extends State<ChangeServiceScreen> {

  int? selectedServiceId;

  int? selectedDoctorId;

  bool isLoading = false;

  List<DichVuModel> services = [];

  List<BacSiModel> doctors = [];

  @override
  void initState() {

    super.initState();

    loadData();
  }

  Future<void> loadData() async {

    try {

      setState(() {
        isLoading = true;
      });

      final bookService =
      BookAppointmentService();

      doctors =
      await bookService
          .getDoctors();

      services =
      await bookService
          .getServices();

      setState(() {
        isLoading = false;
      });

    } catch (e) {

      setState(() {
        isLoading = false;
      });

      debugPrint(e.toString());
    }
  }

  @override
  Widget build(BuildContext context) {

    return Scaffold(

      backgroundColor:
      const Color(0xfff5f7fb),

      appBar: AppBar(

        elevation: 0,

        foregroundColor:
        Colors.white,

        title: const Text(
          'Đổi dịch vụ',
        ),

        flexibleSpace: Container(

          decoration: const BoxDecoration(

            gradient: LinearGradient(

              colors: [

                Color(0xff4facfe),

                Color(0xff00c6fb),
              ],
            ),
          ),
        ),
      ),

      body:

      isLoading

          ? const Center(
        child:
        CircularProgressIndicator(),
      )

          : SingleChildScrollView(

        padding:
        const EdgeInsets.all(20),

        child: Column(

          crossAxisAlignment:
          CrossAxisAlignment.start,

          children: [

            Container(

              padding:
              const EdgeInsets.all(20),

              decoration: BoxDecoration(

                color: Colors.white,

                borderRadius:
                BorderRadius.circular(
                    24),

                boxShadow: [

                  BoxShadow(

                    color:
                    Colors.black
                        .withOpacity(.05),

                    blurRadius: 12,
                  ),
                ],
              ),

              child: Column(

                crossAxisAlignment:
                CrossAxisAlignment.start,

                children: [

                  const Text(

                    'Thông tin lịch khám',

                    style: TextStyle(

                      fontSize: 18,

                      fontWeight:
                      FontWeight.bold,
                    ),
                  ),

                  const SizedBox(height: 20),

                  infoItem(
                    Icons.calendar_month,
                    'Ngày khám',
                    widget.datLich.ngayHen,
                  ),

                  infoItem(
                    Icons.access_time,
                    'Giờ khám',
                    widget.datLich.gioHen,
                  ),

                  infoItem(
                    Icons.person,
                    'Bác sĩ hiện tại',

                    LichSuKhamService
                        .getTenBacSi(
                      widget.datLich
                          .bacSiId,
                    ),
                  ),
                ],
              ),
            ),

            const SizedBox(height: 25),

            const Text(

              'Dịch vụ mới',

              style: TextStyle(

                fontSize: 17,

                fontWeight:
                FontWeight.bold,
              ),
            ),

            const SizedBox(height: 10),

            DropdownButtonFormField<int>(

              value:
              selectedServiceId,

              decoration:
              InputDecoration(

                filled: true,

                fillColor:
                Colors.white,

                border:
                OutlineInputBorder(

                  borderRadius:
                  BorderRadius.circular(
                      18),

                  borderSide:
                  BorderSide.none,
                ),
              ),

              items:
              services.map((service) {

                return DropdownMenuItem<int>(

                  value:
                  service.id,

                  child: Text(
                    service.tenDichVu,
                  ),
                );

              }).toList(),

              onChanged: (v) {

                setState(() {

                  selectedServiceId =
                      v;
                });
              },
            ),

            const SizedBox(height: 25),

            const Text(

              'Bác sĩ mới',

              style: TextStyle(

                fontSize: 17,

                fontWeight:
                FontWeight.bold,
              ),
            ),

            const SizedBox(height: 10),

            DropdownButtonFormField<int>(

              value:
              selectedDoctorId,

              decoration:
              InputDecoration(

                filled: true,

                fillColor:
                Colors.white,

                border:
                OutlineInputBorder(

                  borderRadius:
                  BorderRadius.circular(
                      18),

                  borderSide:
                  BorderSide.none,
                ),
              ),

              items:
              doctors.map((doctor) {

                return DropdownMenuItem<int>(

                  value:
                  doctor.id,

                  child: Text(
                    doctor.hoTen,
                  ),
                );

              }).toList(),

              onChanged: (v) {

                setState(() {

                  selectedDoctorId =
                      v;
                });
              },
            ),

            const SizedBox(height: 35),

            SizedBox(

              width: double.infinity,

              height: 58,

              child: ElevatedButton(

                style:
                ElevatedButton.styleFrom(

                  backgroundColor:
                  Colors.orange,

                  shape:
                  RoundedRectangleBorder(

                    borderRadius:
                    BorderRadius.circular(
                        18),
                  ),
                ),

                onPressed:
                isLoading

                    ? null

                    : () async {

                  if (selectedServiceId ==
                      null) {

                    ScaffoldMessenger.of(
                        context)
                        .showSnackBar(

                      const SnackBar(

                        content: Text(
                          'Vui lòng chọn dịch vụ',
                        ),
                      ),
                    );

                    return;
                  }

                  if (selectedDoctorId ==
                      null) {

                    ScaffoldMessenger.of(
                        context)
                        .showSnackBar(

                      const SnackBar(

                        content: Text(
                          'Vui lòng chọn bác sĩ',
                        ),
                      ),
                    );

                    return;
                  }

                  try {

                    setState(() {
                      isLoading = true;
                    });

                    final success =
                    await LichSuKhamService
                        .doiDichVu(

                      id:
                      widget.datLich.id!,

                      dichVuId:
                      selectedServiceId!,

                      bacSiId:
                      selectedDoctorId!,
                    );

                    setState(() {
                      isLoading = false;
                    });

                    if (success) {

                      ScaffoldMessenger.of(
                          context)
                          .showSnackBar(

                        const SnackBar(

                          content: Text(
                            'Đổi dịch vụ thành công',
                          ),
                        ),
                      );

                      Navigator.pop(
                        context,
                        true,
                      );
                    }

                  } catch (e) {

                    setState(() {
                      isLoading = false;
                    });

                    ScaffoldMessenger.of(
                        context)
                        .showSnackBar(

                      SnackBar(

                        content: Text(
                          e.toString(),
                        ),
                      ),
                    );
                  }
                },

                child:

                isLoading

                    ? const CircularProgressIndicator(
                  color: Colors.white,
                )

                    : const Text(

                  'Xác nhận đổi dịch vụ',

                  style: TextStyle(

                    fontSize: 16,

                    fontWeight:
                    FontWeight.bold,
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget infoItem(
      IconData icon,
      String title,
      String value,
      ) {

    return Padding(

      padding:
      const EdgeInsets.only(
        bottom: 16,
      ),

      child: Row(

        children: [

          Container(

            padding:
            const EdgeInsets.all(10),

            decoration: BoxDecoration(

              color:
              Colors.blue.shade50,

              shape: BoxShape.circle,
            ),

            child: Icon(
              icon,
              color: Colors.blue,
            ),
          ),

          const SizedBox(width: 14),

          Expanded(

            child: Column(

              crossAxisAlignment:
              CrossAxisAlignment.start,

              children: [

                Text(

                  title,

                  style: const TextStyle(
                    color: Colors.grey,
                  ),
                ),

                const SizedBox(height: 4),

                Text(

                  value,

                  style: const TextStyle(

                    fontSize: 15,

                    fontWeight:
                    FontWeight.w600,
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
