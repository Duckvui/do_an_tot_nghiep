
import 'package:flutter/material.dart';
import '../services/invoice_service.dart';
import 'package:shared_preferences/shared_preferences.dart';
class InvoiceScreen extends StatefulWidget {

  const InvoiceScreen({super.key});

  @override
  State<InvoiceScreen> createState() =>
      _InvoiceScreenState();
}

class _InvoiceScreenState
    extends State<InvoiceScreen> {

  final InvoiceService _invoiceService =
      InvoiceService();

  bool isLoading = true;

  List invoices = [];
int? taiKhoanId;

@override
void initState() {
  super.initState();
  loadData();
}

Future<void> loadData() async {

  final prefs = await SharedPreferences.getInstance();

  taiKhoanId = prefs.getInt("user_id");

  if (taiKhoanId != null) {
    await getInvoicePatientDetail(taiKhoanId!);
  }
}

Future<void> getInvoicePatientDetail(int taiKhoanId) async {

  final result = await _invoiceService
      .getInvoicePatientDetail(taiKhoanId);

  if (!mounted) return;

  if (result['success'] == true) {

    setState(() {
      invoices = result['data'];
      isLoading = false;
    });

  } else {

    setState(() {
      isLoading = false;
    });
  }
}
  @override
  Widget build(BuildContext context) {

    return Scaffold(

      backgroundColor:
          const Color(0xffF4F7FC),

      appBar: AppBar(

        elevation: 0,

        backgroundColor: Colors.white,

        title: const Text(

          "Lịch sử thanh toán",

          style: TextStyle(

            color: Colors.black,

            fontWeight: FontWeight.bold,
          ),
        ),

        iconTheme:
            const IconThemeData(
          color: Colors.black,
        ),
      ),

      body: isLoading

          ? const Center(
              child:
                  CircularProgressIndicator(),
            )

          : invoices.isEmpty

              ? const Center(
                  child: Text(
                    "Chưa có hóa đơn",
                  ),
                )

              : ListView.builder(

                  padding:
                      const EdgeInsets.all(
                          16),

                  itemCount:
                      invoices.length,

                  itemBuilder:
                      (context, index) {

                    final item =
                        invoices[index];

                    return invoiceCard(
                        item);
                  },
                ),
    );
  }

  Widget invoiceCard(dynamic item) {

    return Container(

      margin:
          const EdgeInsets.only(
              bottom: 16),

      padding:
          const EdgeInsets.all(18),

      decoration: BoxDecoration(

        color: Colors.white,

        borderRadius:
            BorderRadius.circular(24),

        boxShadow: [

          BoxShadow(

            color:
                Colors.black.withOpacity(
                    0.04),

            blurRadius: 15,

            offset: const Offset(0, 6),
          ),
        ],
      ),

      child: Column(

        children: [

          Row(

            children: [

              Container(

                width: 58,
                height: 58,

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
                      BorderRadius.circular(
                          18),
                ),

                child: const Icon(

                  Icons.receipt_long,

                  color: Colors.white,
                ),
              ),

              const SizedBox(width: 14),

              Expanded(

                child: Column(

                  crossAxisAlignment:
                      CrossAxisAlignment
                          .start,

                  children: [

                    Text(

                      "Hóa đơn #${item['hoa_don_id']}",

                      style:
                          const TextStyle(

                        fontWeight:
                            FontWeight.bold,

                        fontSize: 16,
                      ),
                    ),

                    const SizedBox(
                        height: 5),

                    Text(
                      "BS. ${item['bac_si']}",
                    ),

                    const SizedBox(
                        height: 3),

                    Text(

                      item['created_at']
                          .toString(),

                      style: TextStyle(

                        color:
                            Colors.grey
                                .shade600,

                        fontSize: 12,
                      ),
                    ),
                  ],
                ),
              ),

              Column(

                crossAxisAlignment:
                    CrossAxisAlignment
                        .end,

                children: [

                  Text(

                    "${item['tong_tien']} đ",

                    style:
                        const TextStyle(

                      fontWeight:
                          FontWeight.bold,

                      fontSize: 16,
                    ),
                  ),

                  const SizedBox(
                      height: 6),

                  Container(

                    padding:
                        const EdgeInsets
                            .symmetric(

                      horizontal: 10,
                      vertical: 5,
                    ),

                    decoration:
                        BoxDecoration(

                      color:
                          item['trang_thai'] ==
                                  'da_thanh_toan'

                              ? Colors.green
                                  .shade100

                              : Colors.orange
                                  .shade100,

                      borderRadius:
                          BorderRadius
                              .circular(
                                  20),
                    ),

                    child: Text(

                      item['trang_thai'] ==
                              'da_thanh_toan'

                          ? "Đã thanh toán"

                          : "Chưa thanh toán",

                      style: TextStyle(

                        color:
                            item['trang_thai'] ==
                                    'da_thanh_toan'

                                ? Colors.green

                                : Colors.orange,

                        fontWeight:
                            FontWeight.bold,

                        fontSize: 12,
                      ),
                    ),
                  ),
                ],
              ),
            ],
          ),
        ],
      ),
    );
  }
}