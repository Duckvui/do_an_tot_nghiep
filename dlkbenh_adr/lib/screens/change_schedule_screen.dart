import 'package:flutter/material.dart';

import '../../model/dat_lich.dart';
import '../../services/medical_history_service.dart';

class ChangeScheduleScreen
    extends StatefulWidget {

  final DatLichModel datLich;

  const ChangeScheduleScreen({
    super.key,
    required this.datLich,
  });

  @override
  State<ChangeScheduleScreen>
      createState() =>
      _ChangeScheduleScreenState();
}

class _ChangeScheduleScreenState
    extends State<ChangeScheduleScreen> {

  DateTime? selectedDate;

  TimeOfDay? selectedTime;

  bool isLoading = false;

  @override
  void initState() {

    super.initState();

    selectedDate =
        DateTime.parse(
          widget.datLich.ngayHen,
        );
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
          'Đổi lịch khám',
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

      body: Padding(

        padding:
        const EdgeInsets.all(20),

        child: Column(

          children: [

            Container(

              padding:
              const EdgeInsets.all(18),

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

                children: [

                  ListTile(

                    contentPadding:
                    EdgeInsets.zero,

                    leading: Container(

                      padding:
                      const EdgeInsets
                          .all(10),

                      decoration:
                      BoxDecoration(

                        color:
                        Colors.blue
                            .shade50,

                        shape:
                        BoxShape.circle,
                      ),

                      child: const Icon(
                        Icons.date_range,
                        color:
                        Colors.blue,
                      ),
                    ),

                    title: const Text(
                      'Ngày khám',
                    ),

                    subtitle: Text(

                      selectedDate == null

                          ? 'Chọn ngày'

                          : '${selectedDate!.day}/${selectedDate!.month}/${selectedDate!.year}',
                    ),

                    onTap: () async {

                      final picked =
                      await showDatePicker(

                        context:
                        context,

                        firstDate:
                        DateTime.now(),

                        lastDate:
                        DateTime(2030),

                        initialDate:
                        selectedDate ??
                            DateTime.now(),
                      );

                      if (picked != null) {

                        setState(() {

                          selectedDate =
                              picked;
                        });
                      }
                    },
                  ),

                  const Divider(),

                  ListTile(

                    contentPadding:
                    EdgeInsets.zero,

                    leading: Container(

                      padding:
                      const EdgeInsets
                          .all(10),

                      decoration:
                      BoxDecoration(

                        color:
                        Colors.orange
                            .shade50,

                        shape:
                        BoxShape.circle,
                      ),

                      child: const Icon(
                        Icons.access_time,
                        color:
                        Colors.orange,
                      ),
                    ),

                    title: const Text(
                      'Giờ khám',
                    ),

                    subtitle: Text(

                      selectedTime == null

                          ? widget.datLich
                          .gioHen

                          : selectedTime!
                          .format(
                        context,
                      ),
                    ),

                    onTap: () async {

                      final picked =
                      await showTimePicker(

                        context:
                        context,

                        initialTime:
                        TimeOfDay.now(),
                      );

                      if (picked != null) {

                        setState(() {

                          selectedTime =
                              picked;
                        });
                      }
                    },
                  ),
                ],
              ),
            ),

            const Spacer(),

            SizedBox(

              width: double.infinity,

              height: 58,

              child: ElevatedButton(

                style:
                ElevatedButton.styleFrom(

                  shape:
                  RoundedRectangleBorder(

                    borderRadius:
                    BorderRadius.circular(
                        18),
                  ),

                  backgroundColor:
                  Colors.blue,
                ),

                onPressed:
                isLoading

                    ? null

                    : () async {

                  if (selectedDate ==
                      null ||
                      selectedTime ==
                          null) {

                    ScaffoldMessenger.of(
                        context)
                        .showSnackBar(

                      const SnackBar(

                        content: Text(
                          'Vui lòng chọn ngày giờ',
                        ),
                      ),
                    );

                    return;
                  }

                  try {

                    setState(() {
                      isLoading = true;
                    });

                    final gioHen =
                        '${selectedTime!.hour.toString().padLeft(2, '0')}:'
                        '${selectedTime!.minute.toString().padLeft(2, '0')}';

                    final success =
                    await LichSuKhamService
                        .doiLich(

                      id:
                      widget.datLich.id!,

                      ngayHen:
                      selectedDate!
                          .toString()
                          .split(' ')[0],

                      gioHen:
                      gioHen,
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
                            'Đổi lịch thành công',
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

                  'Xác nhận đổi lịch',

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
}
