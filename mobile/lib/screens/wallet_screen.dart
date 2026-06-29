import 'package:animated_flip_counter/animated_flip_counter.dart';
import 'package:flutter/material.dart';
import 'package:intl/intl.dart';

import '../services/wallet__service.dart';
import '../model/vi_tien.dart';
import '../model/giao_dich_vi.dart';

class WalletScreen extends StatefulWidget {

  const WalletScreen({
    super.key,
  });

  @override
  State<WalletScreen> createState() =>
      _WalletScreenState();
}

class _WalletScreenState
    extends State<WalletScreen> {

  final TextEditingController
  amountController =
  TextEditingController();

  final WalletService
  walletService =
  WalletService();

  final formatter =
  NumberFormat(
    "#,###",
    "vi_VN",
  );

  ViTienModel? wallet;

  List<GiaoDichViModel>
  lichSu = [];

  bool daTaoQR = false;

  String maGiaoDich = "";

  String soTien = "";

  String qrUrl = "";

  int giaoDichId = 0;

  // =========================
  // BIẾN ĐỘNG SỐ DƯ
  // =========================
  double bienDong = 0;

  bool hienBienDong = false;

  bool isLoading = false;

  @override
  void initState() {

    super.initState();

    fetchWallet();
  }

  // =========================
  // LOAD WALLET
  // =========================
  Future<void> fetchWallet() async {

    setState(() {
      isLoading = true;
    });

    try {

      final oldSoDu =
      wallet?.soDu ?? 0;

      final newWallet =

      await walletService
          .getWallet();

      final histories =

      await walletService
          .getHistories();

      final newSoDu =
      newWallet?.soDu ?? 0;

      final diff =
      newSoDu - oldSoDu;

      wallet = newWallet;

      lichSu = histories;

      if (diff != 0) {

        bienDong = diff;

        hienBienDong = true;

        Future.delayed(

          const Duration(
            seconds: 3,
          ),

              () {

            if (mounted) {

              setState(() {

                hienBienDong = false;
              });
            }
          },
        );
      }

    } catch (e) {

      print(
        "LỖI FETCH WALLET:",
      );

      print(e);

    } finally {

      setState(() {
        isLoading = false;
      });
    }
  }

  // =========================
  // TẠO QR
  // =========================
  Future<void> taoQR() async {

    if (amountController.text.isEmpty) {
      return;
    }

    final response =

    await walletService
        .taoNapTien(

      double.tryParse(
        amountController.text,
      ) ?? 0,
    );

    if (response != null &&
        response['success'] == true) {

      final data =
      response['data'];

      setState(() {

        soTien =
        data['so_tien']
            .toString();

        maGiaoDich =
        data['ma_giao_dich']
            .toString();

        qrUrl =
        data['qr_url']
            .toString();

        giaoDichId =
        data['giao_dich_id']
        ?? 0;

        daTaoQR = true;
      });
    }
  }

  // =========================
  // ĐÃ CHUYỂN KHOẢN
  // =========================
  Future<void>
  daChuyenKhoan() async {

    final response =

    await walletService
        .daChuyenKhoan(
      giaoDichId,
    );

    ScaffoldMessenger.of(context)
        .showSnackBar(

      SnackBar(

        content: Text(

          response?['message']
              ?.toString() ??

          "",
        ),
      ),
    );

    fetchWallet();
  }

  // =========================
  // LỊCH SỬ BIẾN ĐỘNG
  // =========================
  void hienThiBienDongSoDu() {

    showModalBottomSheet(

      context: context,

      isScrollControlled: true,

      backgroundColor:
      Colors.transparent,

      builder: (_) {

        return Container(

          height:
          MediaQuery.of(context)
              .size
              .height * 0.75,

          padding:
          const EdgeInsets.all(20),

          decoration:
          const BoxDecoration(

            color: Colors.white,

            borderRadius:
            BorderRadius.vertical(
              top:
              Radius.circular(30),
            ),
          ),

          child: Column(

            children: [

              Container(

                width: 60,

                height: 6,

                decoration:
                BoxDecoration(

                  color:
                  Colors.grey.shade300,

                  borderRadius:
                  BorderRadius.circular(
                      20),
                ),
              ),

              const SizedBox(
                height: 20,
              ),

              const Text(

                "Biến động số dư",

                style: TextStyle(

                  fontSize: 22,

                  fontWeight:
                  FontWeight.bold,
                ),
              ),

              const SizedBox(
                height: 20,
              ),

              Expanded(

                child:

                lichSu.isEmpty

                    ?

                const Center(

                  child: Text(
                    "Chưa có giao dịch",
                  ),
                )

                    :

                ListView.builder(

                  itemCount:
                  lichSu.length,

                  itemBuilder:
                      (context, index) {

                    final item =
                    lichSu[index];

                    final isNap =

                    item.loai == "nap" ||

                    item.loai ==
                        "hoan_tien";

                    return Container(

                      margin:
                      const EdgeInsets.only(
                        bottom: 14,
                      ),

                      padding:
                      const EdgeInsets.all(
                          16),

                      decoration:
                      BoxDecoration(

                        color:
                        Colors.grey.shade50,

                        borderRadius:
                        BorderRadius.circular(
                            18),
                      ),

                      child: Row(

                        children: [

                          // ICON
                          Container(

                            width: 54,

                            height: 54,

                            decoration:
                            BoxDecoration(

                              color:

                              isNap

                                  ?

                              Colors.green
                                  .shade50

                                  :

                              Colors.red
                                  .shade50,

                              borderRadius:
                              BorderRadius.circular(
                                  16),
                            ),

                            child: Icon(

                              isNap

                                  ?

                              Icons.arrow_downward

                                  :

                              Icons.arrow_upward,

                              color:

                              isNap

                                  ?

                              Colors.green

                                  :

                              Colors.red,
                            ),
                          ),

                          const SizedBox(
                            width: 14,
                          ),

                          // INFO
                          Expanded(

                            child: Column(

                              crossAxisAlignment:
                              CrossAxisAlignment
                                  .start,

                              children: [

                                Text(

                                  isNap

                                      ?

                                  "Nạp tiền"

                                      :

                                  "Rút tiền",

                                  style:
                                  const TextStyle(

                                    fontWeight:
                                    FontWeight.bold,

                                    fontSize: 16,
                                  ),
                                ),

                                const SizedBox(
                                  height: 5,
                                ),

                                Text(

                                  item.maGiaoDich,

                                  style:
                                  TextStyle(

                                    color:
                                    Colors.grey
                                        .shade600,
                                  ),
                                ),

                                const SizedBox(
                                  height: 4,
                                ),

                                Text(

                                  item.createdAt
                                      .toString(),

                                  maxLines: 1,

                                  overflow:
                                  TextOverflow
                                      .ellipsis,

                                  style:
                                  TextStyle(

                                    fontSize: 12,

                                    color:
                                    Colors.grey
                                        .shade500,
                                  ),
                                ),
                              ],
                            ),
                          ),

                          // MONEY
                          Column(

                            crossAxisAlignment:
                            CrossAxisAlignment.end,

                            children: [

                              Text(

                                "${isNap ? "+" : "-"}${formatter.format(item.soTien)}đ",

                                style: TextStyle(

                                  color:

                                  isNap

                                      ?

                                  Colors.green

                                      :

                                  Colors.red,

                                  fontWeight:
                                  FontWeight.bold,

                                  fontSize: 17,
                                ),
                              ),

                              const SizedBox(
                                height: 6,
                              ),

                              Container(

                                padding:
                                const EdgeInsets
                                    .symmetric(

                                  horizontal:
                                  10,

                                  vertical: 4,
                                ),

                                decoration:
                                BoxDecoration(

                                  color:

                                  item.trangThai ==
                                      "thanh_cong"

                                      ?

                                  Colors.green
                                      .shade50

                                      :

                                  Colors.orange
                                      .shade50,

                                  borderRadius:
                                  BorderRadius.circular(
                                      20),
                                ),

                                child: Text(

                                  item.trangThai,

                                  style:
                                  TextStyle(

                                    color:

                                    item.trangThai ==
                                        "thanh_cong"

                                        ?

                                    Colors.green

                                        :

                                    Colors.orange,

                                    fontSize: 12,

                                    fontWeight:
                                    FontWeight.bold,
                                  ),
                                ),
                              ),
                            ],
                          ),
                        ],
                      ),
                    );
                  },
                ),
              ),
            ],
          ),
        );
      },
    );
  }

  @override
  Widget build(BuildContext context) {

    return Scaffold(

      backgroundColor:
      Colors.grey.shade100,

      appBar: AppBar(

        title: const Text(
          "Nạp tiền",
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

            // =========================
            // CARD SỐ DƯ
            // =========================
            GestureDetector(

              onTap:
              hienThiBienDongSoDu,

              child: Container(

                width:
                double.infinity,

                padding:
                const EdgeInsets.all(24),

                decoration:
                BoxDecoration(

                  gradient:
                  const LinearGradient(

                    colors: [
                      Colors.blue,
                      Color(0xFF4A90E2),
                    ],
                  ),

                  borderRadius:
                  BorderRadius.circular(
                      24),

                  boxShadow: [

                    BoxShadow(

                      color:
                      Colors.blue
                          .withOpacity(0.2),

                      blurRadius: 20,

                      offset:
                      const Offset(
                          0,
                          10),
                    ),
                  ],
                ),

                child: Column(

                  crossAxisAlignment:
                  CrossAxisAlignment
                      .start,

                  children: [

                    Row(

                      mainAxisAlignment:
                      MainAxisAlignment
                          .spaceBetween,

                      children: [

                        const Text(

                          "Số dư hiện tại",

                          style: TextStyle(

                            color:
                            Colors.white70,

                            fontSize: 16,
                          ),
                        ),

                        if (hienBienDong)

                          Container(

                            padding:
                            const EdgeInsets
                                .symmetric(

                              horizontal: 12,

                              vertical: 6,
                            ),

                            decoration:
                            BoxDecoration(

                              color:

                              bienDong > 0

                                  ?

                              Colors.green

                                  :

                              Colors.red,

                              borderRadius:
                              BorderRadius.circular(
                                  30),
                            ),

                            child: Row(

                              mainAxisSize:
                              MainAxisSize.min,

                              children: [

                                Icon(

                                  bienDong > 0

                                      ?

                                  Icons.arrow_upward

                                      :

                                  Icons.arrow_downward,

                                  color:
                                  Colors.white,

                                  size: 16,
                                ),

                                const SizedBox(
                                  width: 5,
                                ),

                                Text(

                                  "${bienDong > 0 ? "+" : "-"}${formatter.format(bienDong.abs())}đ",

                                  style:
                                  const TextStyle(

                                    color:
                                    Colors.white,

                                    fontWeight:
                                    FontWeight.bold,

                                    fontSize: 13,
                                  ),
                                ),
                              ],
                            ),
                          ),
                      ],
                    ),

                    const SizedBox(
                      height: 14,
                    ),

                    AnimatedFlipCounter(

                      value:
                      wallet?.soDu ?? 0,

                      duration:
                      const Duration(
                        milliseconds: 900,
                      ),

                      thousandSeparator:
                      '.',

                      suffix: "đ",

                      textStyle:
                      const TextStyle(

                        color:
                        Colors.white,

                        fontSize: 34,

                        fontWeight:
                        FontWeight.bold,
                      ),
                    ),
                  ],
                ),
              ),
            ),

            const SizedBox(
              height: 30,
            ),

            // =========================
            // NHẬP TIỀN
            // =========================
            Container(

              padding:
              const EdgeInsets.all(20),

              decoration:
              BoxDecoration(

                color: Colors.white,

                borderRadius:
                BorderRadius.circular(
                    22),
              ),

              child: Column(

                crossAxisAlignment:
                CrossAxisAlignment.start,

                children: [

                  const Text(

                    "Nhập số tiền",

                    style: TextStyle(

                      fontWeight:
                      FontWeight.bold,

                      fontSize: 16,
                    ),
                  ),

                  const SizedBox(
                    height: 14,
                  ),

                  TextField(

                    controller:
                    amountController,

                    keyboardType:
                    TextInputType.number,

                    decoration:
                    InputDecoration(

                      hintText:
                      "Ví dụ: 500000",

                      prefixIcon:
                      const Icon(
                        Icons.payments,
                      ),

                      filled: true,

                      fillColor:
                      Colors.grey.shade100,

                      border:
                      OutlineInputBorder(

                        borderRadius:
                        BorderRadius.circular(
                            16),

                        borderSide:
                        BorderSide.none,
                      ),
                    ),
                  ),

                  const SizedBox(
                    height: 20,
                  ),

                  SizedBox(

                    width:
                    double.infinity,

                    height: 52,

                    child:
                    ElevatedButton(

                      onPressed:
                      taoQR,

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
                              16),
                        ),
                      ),

                      child: const Text(

                        "TẠO QR THANH TOÁN",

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

            const SizedBox(
              height: 25,
            ),

            // =========================
            // QR
            // =========================
            if (daTaoQR)

              Container(

                width:
                double.infinity,

                padding:
                const EdgeInsets.all(22),

                decoration:
                BoxDecoration(

                  color: Colors.white,

                  borderRadius:
                  BorderRadius.circular(
                      24),
                ),

                child: Column(

                  children: [

                    const Text(

                      "Quét mã để chuyển khoản",

                      style: TextStyle(

                        fontSize: 18,

                        fontWeight:
                        FontWeight.bold,
                      ),
                    ),

                    const SizedBox(
                      height: 20,
                    ),

                    qrUrl.isEmpty

                        ?

                    const SizedBox()

                        :

                    Image.network(

                      qrUrl,

                      height: 250,

                      fit:
                      BoxFit.contain,
                    ),

                    const SizedBox(
                      height: 20,
                    ),

                    Text(

                      "${formatter.format(double.tryParse(soTien) ?? 0)}đ",

                      style: const TextStyle(

                        color:
                        Colors.blue,

                        fontWeight:
                        FontWeight.bold,

                        fontSize: 28,
                      ),
                    ),

                    const SizedBox(
                      height: 20,
                    ),

                    SizedBox(

                      width:
                      double.infinity,

                      height: 50,

                      child:
                      ElevatedButton(

                        onPressed:
                        daChuyenKhoan,

                        style:
                        ElevatedButton.styleFrom(

                          backgroundColor:
                          Colors.green,

                          foregroundColor:
                          Colors.white,
                        ),

                        child: const Text(

                          "ĐÃ CHUYỂN KHOẢN",

                          style: TextStyle(

                            fontWeight:
                            FontWeight.bold,
                          ),
                        ),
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
}