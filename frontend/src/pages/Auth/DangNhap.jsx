import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Form, Input, Button, Typography, message } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import { apiRequest } from "../../services/api";

const { Title, Text } = Typography;

const Login = () => {
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const onFinish = async (values) => {
    setLoading(true);
    setServerError("");
    try {
      const res = await apiRequest("/login", "POST", values);
      // Logic xử lý token giữ nguyên như cũ của bạn
      let rawToken = res?.token;
      if (rawToken) {
        const match = rawToken.match(/\d+\|[\w\d]+/);
        localStorage.setItem("token", match ? match[0] : rawToken);
        localStorage.setItem("user", JSON.stringify(res.user || {}));
        localStorage.setItem("permissions", JSON.stringify(res.permissions || []));
        
        message.success("Đăng nhập thành công");
        window.location.href = res.user?.vai_tro === "benh_nhan" ? "/home" : "/TongQuan";
      }
    } catch (err) {
      setServerError(err.message || "Sai tài khoản hoặc mật khẩu");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-screen h-screen flex overflow-hidden font-sans bg-gray-50">
      {/* LEFT: Decorate Area */}
      <div className="w-1/2 h-full bg-gradient-to-br from-[#2f54eb] to-[#1d39c4] text-white p-12 flex flex-col justify-center relative overflow-hidden">
        {/* Decorative Circles */}
        <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-80 h-80 bg-blue-400 opacity-20 rounded-full blur-3xl"></div>
        
        <div className="relative z-10">
          <Title level={1} className="!text-white !font-bold !mb-4">
            Chào mừng đến với<br />Nha Khoa DV
          </Title>
          <Text className="!text-blue-100 !text-lg">
            Hệ thống quản lý phòng khám hiện đại, giúp bạn chăm sóc nụ cười một cách chuyên nghiệp và hiệu quả nhất.
          </Text>
          <img
            src="https://img.freepik.com/free-photo/doctor-with-his-arms-crossed-white-background_1368-5790.jpg"
            alt="doctor"
            className="w-[70%] mt-12 rounded-2xl shadow-2xl border-4 border-white/10"
          />
        </div>
      </div>

      {/* RIGHT: Login Form */}
      <div className="w-1/2 h-full flex items-center justify-center bg-white p-8">
        <div className="w-[400px]">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Đăng nhập</h2>
            <p className="text-gray-500">Vui lòng nhập thông tin để truy cập hệ thống</p>
          </div>

          <Form layout="vertical" onFinish={onFinish} size="large">
            <Form.Item name="username" rules={[{ required: true, message: "Vui lòng nhập username" }]}>
              <Input
                prefix={<UserOutlined className="text-gray-400 mr-2" />}
                placeholder="Username"
                className="h-[50px] rounded-xl border-gray-200 hover:border-[#2f54eb] focus:border-[#2f54eb]"
                onChange={() => setServerError("")}
              />
            </Form.Item>

            <Form.Item name="password" rules={[{ required: true, message: "Vui lòng nhập mật khẩu" }]}>
              <Input.Password
                prefix={<LockOutlined className="text-gray-400 mr-2" />}
                placeholder="Password"
                className="h-[50px] rounded-xl border-gray-200 hover:border-[#2f54eb] focus:border-[#2f54eb]"
                onChange={() => setServerError("")}
              />
            </Form.Item>

            {serverError && (
              <div className="text-red-500 mb-4 text-sm bg-red-50 p-2 rounded-lg text-center">
                {serverError}
              </div>
            )}

            <Button
              type="primary"
              htmlType="submit"
              block
              loading={loading}
              className="h-[50px] rounded-xl !bg-[#2f54eb] hover:!bg-[#1d39c4] text-lg font-medium mt-2"
            >
              Đăng nhập
            </Button>
          </Form>

          <div className="mt-6 text-center text-gray-500 text-sm">
            Chưa có tài khoản?{" "}
            <Link to="/dang-ky" className="text-[#2f54eb] font-medium hover:text-[#1d39c4]">
              Đăng ký
            </Link>
          </div>

          <div className="mt-6 text-center text-gray-400 text-sm">
            Nha Khoa DV © 2026 - Giải pháp quản lý y tế thông minh
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
