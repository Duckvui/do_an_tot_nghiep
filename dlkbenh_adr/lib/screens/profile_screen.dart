import 'package:flutter/material.dart';

import '../model/tai_khoan.dart';
import '../model/ho_so_ca_nhan.dart';
import '../services/profile_service.dart';

class ProfileScreen extends StatefulWidget {
  const ProfileScreen({super.key});

  @override
  State<ProfileScreen> createState() => _ProfileScreenState();
}

class _ProfileScreenState extends State<ProfileScreen> {
  final ProfileService _profileService = ProfileService();

  TaiKhoanModel? userAccount;
  HoSoCaNhanModel? userProfile;
  bool isLoading = true;

  @override
  void initState() {
    super.initState();
    _fetchFullProfile();
  }

  Future<void> _fetchFullProfile() async {
    setState(() => isLoading = true);

    final data = await _profileService.getCompleteProfile();

    if (data != null) {
      setState(() {
        userAccount = data['tai_khoan'];
        userProfile = data['ho_so'];
        isLoading = false;
      });
    } else {
      setState(() => isLoading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    if (isLoading) {
      return const Scaffold(
        body: Center(child: CircularProgressIndicator()),
      );
    }

    return Scaffold(
      appBar: AppBar(
        title: const Text("Thông tin cá nhân"),
        backgroundColor: Colors.blue,
        foregroundColor: Colors.white,
      ),
      body: SingleChildScrollView(
        child: Column(
          children: [
            const SizedBox(height: 20),

            // AVATAR
            Center(
              child: CircleAvatar(
                radius: 60,
                backgroundImage: NetworkImage(
                  userProfile?.avatarUrl ??
                      "https://i.pravatar.cc/150",
                ),
              ),
            ),

            const SizedBox(height: 10),

            // NAME
            Text(
              userProfile?.hoTen ?? "Chưa cập nhật",
              style: const TextStyle(
                fontSize: 22,
                fontWeight: FontWeight.bold,
              ),
            ),

            Text(
              userAccount?.vaiTro ?? "Thành viên",
              style: const TextStyle(color: Colors.grey),
            ),

            const SizedBox(height: 30),

            _buildInfoTile(
              Icons.person,
              "Tên đăng nhập",
              userAccount?.username ?? "",
            ),
            _buildInfoTile(
              Icons.email,
              "Email",
              userAccount?.email ?? "",
            ),
            _buildInfoTile(
              Icons.phone,
              "Số điện thoại",
              userProfile?.soDienThoai ?? "Chưa có",
            ),
            _buildInfoTile(
              Icons.calendar_today,
              "Ngày sinh",
              userProfile?.ngaySinh ?? "Chưa có",
            ),
            _buildInfoTile(
              Icons.male,
              "Giới tính",
              userProfile?.gioiTinh ?? "Khác",
            ),
            _buildInfoTile(
              Icons.location_on,
              "Địa chỉ",
              userProfile?.diaChi ?? "Chưa có",
            ),

            const SizedBox(height: 30),

            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 20),
              child: SizedBox(
                width: double.infinity,
                child: ElevatedButton.icon(
                  onPressed: () {},
                  icon: const Icon(Icons.edit),
                  label: const Text("CHỈNH SỬA THÔNG TIN"),
                  style: ElevatedButton.styleFrom(
                    backgroundColor: Colors.blue,
                    foregroundColor: Colors.white,
                    padding: const EdgeInsets.symmetric(vertical: 12),
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildInfoTile(
      IconData icon, String label, String value) {
    return Container(
      margin: const EdgeInsets.symmetric(
        horizontal: 20,
        vertical: 8,
      ),
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(10),
        boxShadow: [
          BoxShadow(
            color: Colors.grey.withOpacity(0.1),
            blurRadius: 5,
            spreadRadius: 1,
          )
        ],
      ),
      child: Row(
        children: [
          Icon(icon, color: Colors.blue, size: 28),
          const SizedBox(width: 15),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  label,
                  style: const TextStyle(
                    color: Colors.grey,
                    fontSize: 12,
                  ),
                ),
                Text(
                  value,
                  style: const TextStyle(
                    fontSize: 16,
                    fontWeight: FontWeight.w500,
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