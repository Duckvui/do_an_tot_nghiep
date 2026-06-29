import 'package:flutter/material.dart';
import '../services/ApiService.dart';

class ChangePasswordScreen extends StatefulWidget {
  const ChangePasswordScreen({super.key});

  @override
  State<ChangePasswordScreen> createState() =>
      _ChangePasswordScreenState();
}

class _ChangePasswordScreenState
    extends State<ChangePasswordScreen> {

  final _formKey = GlobalKey<FormState>();

  final _oldPassController =
      TextEditingController();

  final _newPassController =
      TextEditingController();

  final _confirmPassController =
      TextEditingController();

  bool _isLoading = false;

  final ApiService _apiService = ApiService();

  Future<void> _handleUpdatePassword() async {

    if (!_formKey.currentState!.validate()) {
      return;
    }

    setState(() => _isLoading = true);

    try {

      final result =
          await _apiService.resetPassword(

        oldPassword:
            _oldPassController.text.trim(),

        newPassword:
            _newPassController.text.trim(),
      );

      if (!mounted) return;

      if (result != null &&
          result['status'] == 'success') {

        ScaffoldMessenger.of(context).showSnackBar(

          SnackBar(

            content: Text(
              result['message'] ??
                  'Đổi mật khẩu thành công',
            ),

            backgroundColor: Colors.green,
          ),
        );

        Navigator.pop(context);

      } else {

        String errorMsg =
            "Có lỗi xảy ra";

        if (result != null &&
            result['message'] != null) {

          if (result['message'] is Map) {

            final errors =
                result['message'] as Map;

            errorMsg =
                errors.values.first[0].toString();

          } else {

            errorMsg =
                result['message'].toString();
          }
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

    _oldPassController.dispose();

    _newPassController.dispose();

    _confirmPassController.dispose();

    super.dispose();
  }

  @override
  Widget build(BuildContext context) {

    return Scaffold(

      appBar: AppBar(

        title: const Text("Đổi mật khẩu"),

        centerTitle: true,
      ),

      body: Padding(

        padding: const EdgeInsets.all(16),

        child: Form(

          key: _formKey,

          child: Column(

            children: [

              // Mật khẩu cũ
              TextFormField(

                controller:
                    _oldPassController,

                obscureText: true,

                decoration:
                    const InputDecoration(

                  labelText:
                      "Mật khẩu cũ",

                  border:
                      OutlineInputBorder(),

                  prefixIcon:
                      Icon(Icons.lock),
                ),

                validator: (value) {

                  if (value == null ||
                      value.isEmpty) {

                    return
                        "Vui lòng nhập mật khẩu cũ";
                  }

                  return null;
                },
              ),

              const SizedBox(height: 16),

              // Mật khẩu mới
              TextFormField(

                controller:
                    _newPassController,

                obscureText: true,

                decoration:
                    const InputDecoration(

                  labelText:
                      "Mật khẩu mới",

                  hintText:
                      "Ví dụ: Hello123@",

                  border:
                      OutlineInputBorder(),

                  prefixIcon:
                      Icon(Icons.lock_outline),
                ),

                validator: (value) {

                  if (value == null ||
                      value.isEmpty) {

                    return
                        "Vui lòng nhập mật khẩu mới";
                  }

                  if (value.length < 8) {

                    return
                        "Mật khẩu phải có ít nhất 8 ký tự";
                  }
                  if(value.length > 14) {

                    return
                        "Mật khẩu không được vượt quá 14 ký tự";
                  }

                  return null;
                },
              ),

              const SizedBox(height: 16),

              // Xác nhận mật khẩu
              TextFormField(

                controller:
                    _confirmPassController,

                obscureText: true,

                decoration:
                    const InputDecoration(

                  labelText:
                      "Xác nhận mật khẩu",

                  border:
                      OutlineInputBorder(),

                  prefixIcon:
                      Icon(Icons.lock_reset),
                ),

                validator: (value) {

                  if (value == null ||
                      value.isEmpty) {

                    return
                        "Vui lòng xác nhận mật khẩu";
                  }

                  if (value !=
                      _newPassController.text) {

                    return
                        "Mật khẩu xác nhận không khớp";
                  }

                  return null;
                },
              ),

              const SizedBox(height: 32),

              SizedBox(

                width: double.infinity,

                height: 50,

                child: ElevatedButton(

                  onPressed: _isLoading
                      ? null
                      : _handleUpdatePassword,

                  child: _isLoading

                      ? const CircularProgressIndicator(
                          color: Colors.white,
                        )

                      : const Text(

                          "Cập nhật mật khẩu",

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