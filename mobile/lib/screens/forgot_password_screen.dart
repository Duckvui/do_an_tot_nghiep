import 'package:flutter/material.dart';
import '../services/Apiservice.dart';

class ForgotPasswordScreen extends StatefulWidget {
  const ForgotPasswordScreen({super.key});

  @override
  State<ForgotPasswordScreen> createState() =>
      _ForgotPasswordScreenState();
}

class _ForgotPasswordScreenState
    extends State<ForgotPasswordScreen> {

  final _formKey = GlobalKey<FormState>();

  final TextEditingController _emailController =
      TextEditingController();

  bool _isLoading = false;

  final ApiService _apiService = ApiService();

  Future<void> _handleForgotPassword() async {

    if (!_formKey.currentState!.validate()) {
      return;
    }

    setState(() => _isLoading = true);

    try {

      final result = await _apiService.post(

        'forgot-password',

        {
          'email':
              _emailController.text.trim(),
        },
      );

      if (!mounted) return;

      if (result != null &&
          result['status'] == 'success') {

        ScaffoldMessenger.of(context).showSnackBar(

          SnackBar(

            content: Text(
              result['message'] ??
                  "Đã gửi yêu cầu đặt lại mật khẩu",
            ),

            backgroundColor: Colors.green,
          ),
        );

        Navigator.pop(context);

      } else {

        String errorMsg =
            result?['message'] ??
                "Có lỗi xảy ra";

        if (result?['message'] is Map) {

          final errors =
              result['message'] as Map;

          errorMsg =
              errors.values.first[0].toString();
        }

        ScaffoldMessenger.of(context).showSnackBar(

          SnackBar(
            content: Text(errorMsg),
            backgroundColor: Colors.red,
          ),
        );
      }

    } catch (e) {

      ScaffoldMessenger.of(context).showSnackBar(

        const SnackBar(

          content:
              Text("Lỗi kết nối hệ thống."),

          backgroundColor: Colors.red,
        ),
      );

    } finally {

      if (mounted) {

        setState(() => _isLoading = false);
      }
    }
  }

  @override
  void dispose() {

    _emailController.dispose();

    super.dispose();
  }

  @override
  Widget build(BuildContext context) {

    return Scaffold(

      appBar: AppBar(

        title: const Text("Quên mật khẩu"),

        backgroundColor: Colors.blue,

        foregroundColor: Colors.white,
      ),

      body: Padding(

        padding: const EdgeInsets.all(20),

        child: Form(

          key: _formKey,

          child: Column(

            children: [

              TextFormField(

                controller: _emailController,

                keyboardType:
                    TextInputType.emailAddress,

                decoration: const InputDecoration(

                  labelText: "Email",

                  hintText: "Nhập email của bạn",

                  prefixIcon: Icon(Icons.email),

                  border: OutlineInputBorder(),
                ),

                validator: (value) {

                  if (value == null ||
                      value.isEmpty) {

                    return "Vui lòng nhập email";
                  }

                  if (!RegExp(

                    r'^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$',

                  ).hasMatch(value)) {

                    return "Email không hợp lệ";
                  }

                  return null;
                },
              ),

              const SizedBox(height: 30),

              SizedBox(

                width: double.infinity,

                height: 50,

                child: ElevatedButton(

                  onPressed: _isLoading
                      ? null
                      : _handleForgotPassword,

                  style: ElevatedButton.styleFrom(

                    backgroundColor: Colors.blue,

                    foregroundColor: Colors.white,
                  ),

                  child: _isLoading

                      ? const CircularProgressIndicator(
                          color: Colors.white,
                        )

                      : const Text(

                          "GỬI",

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
      ),
    );
  }
}