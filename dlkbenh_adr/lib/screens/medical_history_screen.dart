
import 'package:flutter/material.dart';

import '../../model/dat_lich.dart';
import '../../services/medical_history_service.dart';

import 'change_schedule_screen.dart';
import 'change_service_screen.dart';

class MedicalHistoryScreen extends StatefulWidget {

  const MedicalHistoryScreen({
    super.key,
  });

  @override
  State<MedicalHistoryScreen> createState() =>
      _MedicalHistoryScreenState();
}

class _MedicalHistoryScreenState
    extends State<MedicalHistoryScreen> {

  bool isLoading = true;

  List<DatLichModel> histories = [];

  String selectedFilter = 'all';

  @override
  void initState() {

    super.initState();

    loadData();
  }

  Future<void> loadData() async {

    try {

      final data =
      await LichSuKhamService
          .getLichSuKham();

      setState(() {

        histories = data;

        isLoading = false;
      });

    } catch (e) {

      setState(() {
        isLoading = false;
      });

      debugPrint(e.toString());
    }
  }

  Color getStatusColor(String status) {

    switch (status) {

      case "da_kham":
        return Colors.green;

      case "cho_kham":
        return Colors.orange;

      case "da_huy":
        return Colors.red;

      case "da_xac_nhan":
        return Colors.blue;

      case "cho_xac_nhan":
        return Colors.deepPurple;

      default:
        return Colors.grey;
    }
  }

  String getStatusText(String status) {

    switch (status) {

      case "da_kham":
        return "Đã khám";

      case "cho_kham":
        return "Chờ khám";

      case "da_huy":
        return "Đã hủy";

      case "da_xac_nhan":
        return "Đã xác nhận";

      case "cho_xac_nhan":
        return "Chờ xác nhận";

      default:
        return status;
    }
  }

  List<DatLichModel> get filteredList {

    if (selectedFilter == 'all') {
      return histories;
    }

    return histories.where((e) {

      return e.tinhTrang ==
          selectedFilter;

    }).toList();
  }

  void showDetail(
      DatLichModel item,
      ) {

    showModalBottomSheet(

      context: context,

      isScrollControlled: true,

      backgroundColor:
      Colors.transparent,

      builder: (_) {

        return Container(

          padding:
          const EdgeInsets.all(22),

          decoration: const BoxDecoration(

            color: Colors.white,

            borderRadius:
            BorderRadius.vertical(
              top: Radius.circular(30),
            ),
          ),

          child: Column(

            mainAxisSize:
            MainAxisSize.min,

            crossAxisAlignment:
            CrossAxisAlignment.start,

            children: [

              Center(

                child: Container(

                  width: 60,
                  height: 6,

                  decoration: BoxDecoration(

                    color:
                    Colors.grey.shade300,

                    borderRadius:
                    BorderRadius.circular(
                        20),
                  ),
                ),
              ),

              const SizedBox(height: 25),

              Text(

                LichSuKhamService
                    .getTenBacSi(
                  item.bacSiId,
                ),

                style: const TextStyle(

                  fontSize: 22,

                  fontWeight:
                  FontWeight.bold,
                ),
              ),

              const SizedBox(height: 25),

              detailItem(
                Icons.calendar_month,
                item.ngayHen,
              ),

              detailItem(
                Icons.access_time,
                item.gioHen,
              ),

              detailItem(

                Icons.info,

                getStatusText(
                  item.tinhTrang ?? '',
                ),
              ),

              if (item.ghiChu != null &&
                  item.ghiChu!.isNotEmpty)

                detailItem(
                  Icons.notes,
                  item.ghiChu!,
                ),

              const SizedBox(height: 25),

              if (item.tinhTrang ==
                  'cho_xac_nhan') ...[

                buildButton(

                  title:
                  'Đổi lịch khám',

                  icon:
                  Icons.edit_calendar,

                  color:
                  Colors.blue,

                  onTap: () async {

                    final result =
                    await Navigator.push(

                      context,

                      MaterialPageRoute(

                        builder: (_) {

                          return
                            ChangeScheduleScreen(
                              datLich: item,
                            );
                        },
                      ),
                    );

                    if (result == true) {

                      loadData();
                    }
                  },
                ),

                const SizedBox(height: 12),

                buildButton(

                  title:
                  'Đổi dịch vụ',

                  icon:
                  Icons.medical_services,

                  color:
                  Colors.blue,

                  onTap: () async {

                    final result =
                    await Navigator.push(

                      context,

                      MaterialPageRoute(

                        builder: (_) {

                          return
                            ChangeServiceScreen(
                              datLich: item,
                            );
                        },
                      ),
                    );

                    if (result == true) {

                      loadData();
                    }
                  },
                ),

                const SizedBox(height: 12),

                buildButton(

                  title:
                  'Hủy lịch khám',

                  icon:
                  Icons.cancel,

                  color:
                  Colors.blue,

                  onTap: () {

                    showCancelDialog(item);
                  },
                ),
              ],
            ],
          ),
        );
      },
    );
  }

  void showCancelDialog(
      DatLichModel item,
      ) {

    showDialog(

      context: context,

      builder: (_) {

        return AlertDialog(

          shape:
          RoundedRectangleBorder(

            borderRadius:
            BorderRadius.circular(
                20),
          ),

          title: const Text(
            'Hủy lịch khám',
          ),

          content: const Text(
            'Bạn có chắc muốn hủy lịch khám này?',
          ),

          actions: [

            TextButton(

              onPressed: () {

                Navigator.pop(context);
              },

              child: const Text(
                'Không',
              ),
            ),

            ElevatedButton(

              style:
              ElevatedButton.styleFrom(
                backgroundColor:
                Colors.red,
              ),

              onPressed: () async {

                try {

                  Navigator.pop(context);

                  final success =
                  await LichSuKhamService
                      .huyLich(
                    item.id!,
                  );

                  if (success) {

                    ScaffoldMessenger.of(
                        context)
                        .showSnackBar(

                      const SnackBar(

                        content: Text(
                          'Hủy lịch thành công',
                        ),
                      ),
                    );

                    loadData();
                  }

                } catch (e) {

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

              child: const Text(
                'Hủy lịch',
              ),
            ),
          ],
        );
      },
    );
  }

  Widget detailItem(
      IconData icon,
      String text,
      ) {

    return Padding(

      padding:
      const EdgeInsets.only(
        bottom: 14,
      ),

      child: Row(

        crossAxisAlignment:
        CrossAxisAlignment.start,

        children: [

          Icon(
            icon,
            color: Colors.blue,
          ),

          const SizedBox(width: 12),

          Expanded(

            child: Text(

              text,

              style: const TextStyle(
                fontSize: 15,
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget buildButton({

    required String title,

    required IconData icon,

    required Color color,

    required VoidCallback onTap,
  }) {

    return SizedBox(

      width: double.infinity,

      height: 54,

      child: ElevatedButton.icon(

        style:
        ElevatedButton.styleFrom(

          backgroundColor:
          color,

          shape:
          RoundedRectangleBorder(

            borderRadius:
            BorderRadius.circular(
                18),
          ),
        ),

        onPressed: onTap,

        icon: Icon(icon),

        label: Text(

          title,

          style: const TextStyle(
            fontWeight:
            FontWeight.bold,
          ),
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {

    return Scaffold(

      backgroundColor:
      const Color(0xfff5f7fb),

      appBar: AppBar(

        elevation: 0,

        centerTitle: true,

        title: const Text(

          'Lịch sử khám',

          style: TextStyle(
            fontWeight:
            FontWeight.bold,
          ),
        ),

        flexibleSpace: Container(

          decoration: const BoxDecoration(

            gradient: LinearGradient(

              begin:
              Alignment.topLeft,

              end:
              Alignment.bottomRight,

              colors: [

                Color(0xff4facfe),

                Color(0xff00c6fb),
              ],
            ),
          ),
        ),

        foregroundColor:
        Colors.white,
      ),

      body: Column(

        children: [

          const SizedBox(height: 12),

          SizedBox(

            height: 50,

            child: ListView(

              scrollDirection:
              Axis.horizontal,

              padding:
              const EdgeInsets.symmetric(
                horizontal: 12,
              ),

              children: [

                buildFilter(
                  'all',
                  'Tất cả',
                ),

                buildFilter(
                  'cho_xac_nhan',
                  'Chờ xác nhận',
                ),

                buildFilter(
                  'da_den',
                  'Đã xác nhận',
                ),

                buildFilter(
                  'da_kham',
                  'Đã khám',
                ),

                buildFilter(
                  'da_huy',
                  'Đã hủy',
                ),
              ],
            ),
          ),

          Expanded(

            child: isLoading

                ? const Center(
              child:
              CircularProgressIndicator(),
            )

                : filteredList.isEmpty

                ? const Center(
              child: Text(
                "Không có dữ liệu",
              ),
            )

                : ListView.builder(

              padding:
              const EdgeInsets.all(
                  16),

              itemCount:
              filteredList.length,

              itemBuilder:
                  (_, index) {

                final item =
                filteredList[index];

                return GestureDetector(

                  onTap: () {

                    showDetail(item);
                  },

                  child:
                  AnimatedContainer(

                    duration:
                    const Duration(
                      milliseconds: 250,
                    ),

                    margin:
                    const EdgeInsets.only(
                      bottom: 18,
                    ),

                    decoration:
                    BoxDecoration(

                      borderRadius:
                      BorderRadius.circular(
                          24),

                      gradient:
                      LinearGradient(

                        begin:
                        Alignment.topLeft,

                        end:
                        Alignment.bottomRight,

                        colors: [

                          Colors.white,

                          Colors.blue
                              .shade50,
                        ],
                      ),

                      boxShadow: [

                        BoxShadow(

                          color:
                          Colors.blue
                              .withOpacity(
                            .08,
                          ),

                          blurRadius:
                          18,

                          offset:
                          const Offset(
                            0,
                            8,
                          ),
                        ),
                      ],
                    ),

                    child: Padding(

                      padding:
                      const EdgeInsets
                          .all(18),

                      child: Column(

                        crossAxisAlignment:
                        CrossAxisAlignment
                            .start,

                        children: [

                          Row(

                            children: [

                              Container(

                                padding:
                                const EdgeInsets
                                    .all(14),

                                decoration:
                                BoxDecoration(

                                  shape:
                                  BoxShape
                                      .circle,

                                  gradient:
                                  LinearGradient(

                                    colors: [

                                      getStatusColor(
                                        item.tinhTrang ??
                                            '',
                                      ),

                                      getStatusColor(
                                        item.tinhTrang ??
                                            '',
                                      ).withOpacity(
                                        .7,
                                      ),
                                    ],
                                  ),
                                ),

                                child:
                                const Icon(

                                  Icons
                                      .medical_services,

                                  color:
                                  Colors.white,
                                ),
                              ),

                              const SizedBox(
                                  width:
                                  15),

                              Expanded(

                                child:
                                Column(

                                  crossAxisAlignment:
                                  CrossAxisAlignment
                                      .start,

                                  children: [

                                    Text(

                                      LichSuKhamService
                                          .getTenBacSi(
                                        item.bacSiId,
                                      ),

                                      style:
                                      const TextStyle(

                                        fontSize:
                                        18,

                                        fontWeight:
                                        FontWeight.bold,
                                      ),
                                    ),

                                    const SizedBox(
                                        height:
                                        6),

                                    Row(

                                      children: [

                                        const Icon(
                                          Icons
                                              .calendar_month,
                                          size: 16,
                                          color:
                                          Colors.grey,
                                        ),

                                        const SizedBox(
                                            width:
                                            5),

                                        Text(
                                          item.ngayHen,
                                        ),
                                      ],
                                    ),

                                    const SizedBox(
                                        height:
                                        4),

                                    Row(

                                      children: [

                                        const Icon(
                                          Icons
                                              .access_time,
                                          size: 16,
                                          color:
                                          Colors.grey,
                                        ),

                                        const SizedBox(
                                            width:
                                            5),

                                        Text(
                                          item.gioHen,
                                        ),
                                      ],
                                    ),
                                  ],
                                ),
                              ),

                              Container(

                                padding:
                                const EdgeInsets.symmetric(
                                  horizontal:
                                  14,

                                  vertical:
                                  8,
                                ),

                                decoration:
                                BoxDecoration(

                                  color:
                                  getStatusColor(
                                    item.tinhTrang ??
                                        '',
                                  ),

                                  borderRadius:
                                  BorderRadius.circular(
                                      30),
                                ),

                                child: Text(

                                  getStatusText(
                                    item.tinhTrang ??
                                        '',
                                  ),

                                  style:
                                  const TextStyle(

                                    color:
                                    Colors.white,

                                    fontWeight:
                                    FontWeight.bold,
                                  ),
                                ),
                              ),
                            ],
                          ),

                          if (item.ghiChu !=
                              null &&
                              item.ghiChu!
                                  .isNotEmpty) ...[

                            const SizedBox(
                                height: 18),

                            Container(

                              width:
                              double.infinity,

                              padding:
                              const EdgeInsets
                                  .all(14),

                              decoration:
                              BoxDecoration(

                                color:
                                Colors.white
                                    .withOpacity(
                                  .7,
                                ),

                                borderRadius:
                                BorderRadius.circular(
                                    16),
                              ),

                              child: Row(

                                crossAxisAlignment:
                                CrossAxisAlignment
                                    .start,

                                children: [

                                  const Icon(
                                    Icons.notes,
                                    color:
                                    Colors.blue,
                                  ),

                                  const SizedBox(
                                      width:
                                      10),

                                  Expanded(
                                    child: Text(
                                      item
                                          .ghiChu!,
                                    ),
                                  ),
                                ],
                              ),
                            ),
                          ],
                        ],
                      ),
                    ),
                  ),
                );
              },
            ),
          ),
        ],
      ),
    );
  }

  Widget buildFilter(
      String value,
      String text,
      ) {

    final isSelected =
        selectedFilter == value;

    return GestureDetector(

      onTap: () {

        setState(() {

          selectedFilter = value;
        });
      },

      child: Container(

        margin:
        const EdgeInsets.only(
          right: 10,
        ),

        padding:
        const EdgeInsets.symmetric(
          horizontal: 18,
          vertical: 10,
        ),

        decoration: BoxDecoration(

          gradient: isSelected

              ? const LinearGradient(

            colors: [

              Color(0xff4facfe),

              Color(0xff00c6fb),
            ],
          )

              : null,

          color:
          isSelected
              ? null
              : Colors.white,

          borderRadius:
          BorderRadius.circular(30),

          boxShadow: [

            BoxShadow(

              color:
              Colors.black
                  .withOpacity(.05),

              blurRadius: 10,
            ),
          ],
        ),

        child: Center(

          child: Text(

            text,

            style: TextStyle(

              color: isSelected
                  ? Colors.white
                  : Colors.black,

              fontWeight:
              FontWeight.bold,
            ),
          ),
        ),
      ),
    );
  }
}
