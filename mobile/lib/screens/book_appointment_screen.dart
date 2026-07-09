import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:dio/dio.dart';
import '../model/bac_si.dart';
import '../model/dat_lich.dart';
import '../model/dich_vu.dart';
import '../screens/home_screen.dart';
import '../services/book_appointment_service.dart';
import '../services/wallet__service.dart';

class BookAppointmentScreen extends StatefulWidget {

  const BookAppointmentScreen({
    super.key,
  });

  @override
  State<BookAppointmentScreen> createState() =>
      _BookAppointmentScreenState();
}

class _BookAppointmentScreenState
    extends State<BookAppointmentScreen> {

  final BookAppointmentService
  apiService =
  BookAppointmentService();

  final WalletService
  walletService =
  WalletService();

  bool isLoading = true;

  int? selectedDoctorId;

  int? selectedServiceId;

  DateTime? selectedDate;

  TimeOfDay? selectedTime;

  int? benhNhanId;

  double tongTien = 0;

  String paymentMethod = "vi";

  double soDuVi = 0;

  bool dangThanhToan = false;

  final formatter =
  NumberFormat(
    "#,###",
    "vi_VN",
  );

  final TextEditingController
  noteController =
  TextEditingController();

  // DATA API
  List<BacSiModel>
  doctors = [];

  List<DichVuModel>
  services = [];
  List<DatLichModel> 
  LichDaDat = [];

  @override
  void initState() {

    super.initState();

    fetchData();
  }

  @override
  void dispose() {

    noteController.dispose();

    super.dispose();
  }

  // =========================
  // LOAD API
  // =========================
  Future<void> fetchData() async {

    try {

      SharedPreferences prefs =

      await SharedPreferences
          .getInstance();

      benhNhanId =

      prefs.getInt(
        'user_id',
      );

      doctors =

      await apiService
          .getDoctors();

      services =

      await apiService
          .getServices();

      final wallet =

      await walletService
          .getWallet();

      soDuVi =
          wallet?.soDu ?? 0;

      if (!mounted) return;

      setState(() {

        isLoading = false;
      });

    } catch (e) {

      print(e);

      if (!mounted) return;

      setState(() {

        isLoading = false;
      });
    }
  }

  // =========================
  // CHỌN NGÀY
  // =========================
   Future<void> pickDate() async {
  final picked = await showDatePicker(
    context: context,
    initialDate: DateTime.now(),
    firstDate: DateTime.now(),
    lastDate: DateTime(2035),
  );

  if (picked != null) {
    final data = await apiService.getLichDatConTrong(
      DateFormat('yyyy-MM-dd').format(picked),selectedDoctorId ?? 0

    );
    print(data);
print(data.map((e) => e.gioHen).toList());
    setState(() {
      selectedDate = picked;
      LichDaDat = data;
    });
  }
}

  // =========================
  // CHỌN GIỜ
  // =========================
Future<void> pickTime() async {

  final List<TimeOfDay> times = [];

  // 07:30 -> 12:30
  for (int h = 7; h <= 12; h++) {
    for (int m in [0, 15, 30, 45]) {

      if (h == 7 && m < 30) continue;
      if (h == 12 && m > 30) continue;

      times.add(TimeOfDay(hour: h, minute: m));
    }
  }

  // 13:30 -> 19:00
  for (int h = 13; h <= 19; h++) {
    for (int m in [0, 15, 30, 45]) {

      if (h == 13 && m < 30) continue;
      if (h == 19 && m > 0) continue;

      times.add(TimeOfDay(hour: h, minute: m));

    times.removeWhere((time) {
    final value =
        "${time.hour.toString().padLeft(2, '0')}:"
        "${time.minute.toString().padLeft(2, '0')}";

    return LichDaDat.any((e) {
      final gio = e.gioHen.toString().trim().substring(0, 5);
      return gio == value;
    });
  });
    }
  }

  final picked = await showModalBottomSheet<TimeOfDay>(
    context: context,
    builder: (_) {
      return SizedBox(
        height: 450,
        child: ListView.builder(
          itemCount: times.length,
          itemBuilder: (context, index) {

            final t = times[index];

            return ListTile(
              leading: const Icon(Icons.access_time),
              title: Text(
                "${t.hour.toString().padLeft(2, '0')}:${t.minute.toString().padLeft(2, '0')}",
              ),
              onTap: () {
                Navigator.pop(context, t);
              },
            );
          },
        ),
      );
    },
  );

  if (picked != null) {
    setState(() {
      selectedTime = picked;
    });
  }
}
  // =========================
  // ĐẶT LỊCH
  // =========================
 Future<void> submitAppointment() async {
  // 1. Kiểm tra thông tin đầu vào
  if (selectedDoctorId == null ||
      selectedServiceId == null ||
      selectedDate == null ||
      selectedTime == null) {
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(content: Text('Vui lòng nhập đầy đủ thông tin')),
    );
    return;
  }

  setState(() {
    dangThanhToan = true;
  });

  try {
    // 2. Tạo model
    DatLichModel model = DatLichModel(
      benhNhanId: benhNhanId ?? 0,
      bacSiId: selectedDoctorId,
      dichVuId: selectedServiceId,
      ngayHen: "${selectedDate!.year}-${selectedDate!.month.toString().padLeft(2, '0')}-${selectedDate!.day.toString().padLeft(2, '0')}",
      gioHen: "${selectedTime!.hour.toString().padLeft(2, '0')}:${selectedTime!.minute.toString().padLeft(2, '0')}:00",
      ghiChu: noteController.text,
      hinhThucThanhToan: paymentMethod,
      trangThaiThanhToan: paymentMethod == "offline" ? "cho_thanh_toan" : "da_thanh_toan",
      soTien: tongTien,
    );

    // 3. GỌI API (Lưu ý: API này cần trả về kiểu Map<String, dynamic> thay vì bool)
    final result = await apiService.createAppointment(model);

    if (!mounted) return;

    // 4. Kiểm tra kết quả trả về từ Laravel
    if (result != null && result['success'] == true) {
  print("SUCCESS");
  print("mounted = $mounted");

  ScaffoldMessenger.of(context).showSnackBar(
    SnackBar(
      content: Text(
        paymentMethod == "vi"
            ? "Thanh toán ví thành công"
            : "Đặt lịch thành công",
      ),
      duration: const Duration(seconds: 1),
    ),
  );

  Future.delayed(const Duration(seconds: 1), () {
    if (!mounted) return;

    print("CHUYEN VE HOME");

    Navigator.of(context, rootNavigator: true).pushAndRemoveUntil(
      MaterialPageRoute(
        builder: (_) => const DentalHomeScreen(),
      ),
      (route) => false,
    );
  });

  return;
} else {
      // Bóc tách thông báo lỗi từ Laravel
      String message = 'Đặt lịch thất bại';
      if (result != null) {
        if (result['errors'] != null) {
          final errors = result['errors'] as Map<String, dynamic>;
          message = (errors.values.first as List).first.toString();
        } else if (result['message'] != null) {
          message = result['message'].toString();
        }
      }
      
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(message)),
      );
    }
  } catch (e) {
    print("LỖI HỆ THỐNG: $e");
    if (!mounted) return;
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(content: Text("Có lỗi xảy ra, vui lòng thử lại sau")),
    );
  } finally {
    // Luôn luôn tắt loading dù thành công hay thất bại
    if (mounted) {
      setState(() {
        dangThanhToan = false;
      });
    }
  }
}

  @override
  Widget build(BuildContext context) {

    return Scaffold(

      backgroundColor:
      Colors.grey.shade100,

      appBar: AppBar(

        title: const Text(
          'Đặt lịch khám',
        ),

        backgroundColor:
        Colors.blue,

        foregroundColor:
        Colors.white,
      ),

      body:

      isLoading

          ?

      const Center(
        child:
        CircularProgressIndicator(),
      )

          :

      SingleChildScrollView(

        padding:
        const EdgeInsets.all(16),

        child: Column(

          crossAxisAlignment:
          CrossAxisAlignment.start,

          children: [

            // HEADER
            Container(

              width:
              double.infinity,

              padding:
              const EdgeInsets.all(
                  20),

              decoration:
              BoxDecoration(

                color: Colors.blue,

                borderRadius:
                BorderRadius.circular(
                    20),
              ),

              child: const Column(

                crossAxisAlignment:
                CrossAxisAlignment.start,

                children: [

                  Text(

                    'Đặt lịch dễ dàng',

                    style: TextStyle(

                      color:
                      Colors.white70,

                      fontSize: 16,
                    ),
                  ),

                  SizedBox(height: 8),

                  Text(

                    'Chọn bác sĩ và dịch vụ phù hợp',

                    style: TextStyle(

                      color:
                      Colors.white,

                      fontSize: 22,

                      fontWeight:
                      FontWeight.bold,
                    ),
                  ),
                ],
              ),
            ),

            const SizedBox(height: 25),

            // BÁC SĨ
            const Text(

              'Bác sĩ',

              style: TextStyle(

                fontSize: 16,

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
                      15),

                  borderSide:
                  BorderSide.none,
                ),
              ),

              hint:
              const Text(
                'Chọn bác sĩ',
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

              onChanged: (value) {

                setState(() {

                  selectedDoctorId =
                      value;
                });
              },
            ),

            const SizedBox(height: 20),

            // DỊCH VỤ
            const Text(

              'Dịch vụ',

              style: TextStyle(

                fontSize: 16,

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
                      15),

                  borderSide:
                  BorderSide.none,
                ),
              ),

              hint:
              const Text(
                'Chọn dịch vụ',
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

              onChanged: (value) {

                final selectedService =

                services.firstWhere(
                      (e) =>
                  e.id == value,
                );

                setState(() {

                  selectedServiceId =
                      value;

                  tongTien =

                      double.tryParse(

                        selectedService.gia
                            .toString(),
                      ) ?? 0;
                });
              },
            ),

            const SizedBox(height: 20),

            // TIỀN
            if (tongTien > 0)

              Container(

                width:
                double.infinity,

                padding:
                const EdgeInsets.all(
                    18),

                decoration:
                BoxDecoration(

                  color:
                  Colors.green
                      .shade50,

                  borderRadius:
                  BorderRadius.circular(
                      16),
                ),

                child: Column(

                  crossAxisAlignment:
                  CrossAxisAlignment
                      .start,

                  children: [

                    const Text(

                      "Số tiền cần thanh toán",

                      style: TextStyle(

                        fontWeight:
                        FontWeight.bold,

                        fontSize: 15,
                      ),
                    ),

                    const SizedBox(
                      height: 10,
                    ),

                    Text(

                      "${formatter.format(tongTien)}đ",

                      style:
                      const TextStyle(

                        color:
                        Colors.green,

                        fontWeight:
                        FontWeight.bold,

                        fontSize: 28,
                      ),
                    ),

                    const SizedBox(
                      height: 8,
                    ),

                    Text(

                      "Số dư ví: ${formatter.format(soDuVi)}đ",

                      style:
                      TextStyle(

                        color:
                        Colors.grey
                            .shade700,
                      ),
                    ),
                  ],
                ),
              ),

            const SizedBox(height: 20),

            // THANH TOÁN
            const Text(

              'Hình thức thanh toán',

              style: TextStyle(

                fontSize: 16,

                fontWeight:
                FontWeight.bold,
              ),
            ),

            const SizedBox(height: 10),

            Container(

              padding:
              const EdgeInsets.all(15),

              decoration:
              BoxDecoration(

                color: Colors.white,

                borderRadius:
                BorderRadius.circular(
                    16),
              ),

              child: Column(

                children: [

                  RadioListTile(

                    value: "vi",

                    groupValue:
                    paymentMethod,

                    title:
                    const Text(
                      "Thanh toán bằng ví",
                    ),

                    onChanged: (value) {

                      setState(() {

                        paymentMethod =
                        value!;
                      });
                    },
                  ),

                  RadioListTile(

                    value: "offline",

                    groupValue:
                    paymentMethod,

                    title:
                    const Text(
                      "Thanh toán trực tiếp",
                    ),

                    onChanged: (value) {

                      setState(() {

                        paymentMethod =
                        value!;
                      });
                    },
                  ),
                ],
              ),
            ),

            const SizedBox(height: 20),

            // NGÀY
            InkWell(

              onTap: pickDate,

              child: Container(

                width:
                double.infinity,

                padding:
                const EdgeInsets.symmetric(

                  horizontal: 15,

                  vertical: 18,
                ),

                decoration:
                BoxDecoration(

                  color: Colors.white,

                  borderRadius:
                  BorderRadius.circular(
                      15),
                ),

                child: Row(

                  children: [

                    const Icon(

                      Icons.calendar_month,

                      color:
                      Colors.blue,
                    ),

                    const SizedBox(
                        width: 10),

                    Text(

                      selectedDate == null

                          ?

                      'Chọn ngày khám'

                          :

                      '${selectedDate!.day}/${selectedDate!.month}/${selectedDate!.year}',
                    ),
                  ],
                ),
              ),
            ),

            const SizedBox(height: 20),

            // GIỜ
            InkWell(

              onTap: pickTime,

              child: Container(

                width:
                double.infinity,

                padding:
                const EdgeInsets.symmetric(

                  horizontal: 15,

                  vertical: 18,
                ),

                decoration:
                BoxDecoration(

                  color: Colors.white,

                  borderRadius:
                  BorderRadius.circular(
                      15),
                ),

                child: Row(

                  children: [

                    const Icon(

                      Icons.access_time,

                      color:
                      Colors.blue,
                    ),

                    const SizedBox(
                        width: 10),

                    Text(

                      selectedTime == null

                          ?

                      'Chọn giờ khám'

                          :

                      selectedTime!
                          .format(context),
                    ),
                  ],
                ),
              ),
            ),

            const SizedBox(height: 20),

            // NOTE
            TextField(

              controller:
              noteController,

              maxLines: 4,

              decoration:
              InputDecoration(

                hintText:
                'Nhập ghi chú',

                filled: true,

                fillColor:
                Colors.white,

                border:
                OutlineInputBorder(

                  borderRadius:
                  BorderRadius.circular(
                      15),

                  borderSide:
                  BorderSide.none,
                ),
              ),
            ),

            const SizedBox(height: 30),

            // BUTTON
            SizedBox(

              width:
              double.infinity,

              height: 55,

              child:
              ElevatedButton(

                onPressed:

                dangThanhToan

                    ?

                null

                    :

                submitAppointment,

                style:
                ElevatedButton
                    .styleFrom(

                  backgroundColor:
                  Colors.blue,

                  foregroundColor:
                  Colors.white,

                  shape:
                  RoundedRectangleBorder(

                    borderRadius:
                    BorderRadius.circular(
                        15),
                  ),
                ),

                child:

                dangThanhToan

                    ?

                const CircularProgressIndicator(
                  color:
                  Colors.white,
                )

                    :

                const Text(

                  'ĐẶT LỊCH',

                  style: TextStyle(

                    fontWeight:
                    FontWeight.bold,

                    fontSize: 16,
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}