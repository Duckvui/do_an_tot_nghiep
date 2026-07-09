import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Form, Input, Button, Typography, message } from "antd";
import {
  LockOutlined,
  MailOutlined,
  PhoneOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { apiRequest } from "../../services/api";

const { Title, Text } = Typography;

const Register = () => {
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");
  const navigate = useNavigate();

  const clearError = () => setServerError("");

  const onFinish = async (values) => {
    setLoading(true);
    setServerError("");

    try {
      const payload = {
        username: values.username.trim(),
        password: values.password,
        email: values.email.trim(),
        ho_ten: values.ho_ten.trim(),
        so_dien_thoai: values.so_dien_thoai.trim(),
      };

      const res = await apiRequest("/tai-khoan/dang-ky", "POST", payload);

      if (res?.status === "success") {
        message.success("Đăng ký thành công");
        navigate("/");
        return;
      }

      setServerError(res?.message || "Đăng ký thất bại");
    } catch (err) {
      setServerError(err.message || "Đăng ký thất bại");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-screen min-h-screen flex overflow-hidden font-sans bg-gray-50">
      <div className="hidden lg:flex w-1/2 min-h-screen bg-gradient-to-br from-[#2f54eb] to-[#1d39c4] text-white p-12 flex-col justify-center relative overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-80 h-80 bg-blue-400 opacity-20 rounded-full blur-3xl"></div>

        <div className="relative z-10">
          <Title level={1} className="!text-white !font-bold !mb-4">
            Tạo tài khoản<br />Nha Khoa DV
          </Title>
          <Text className="!text-blue-100 !text-lg">
            Đăng ký tài khoản bệnh nhân để đặt lịch, theo dõi lịch khám và quản lý thông tin cá nhân.
          </Text>
          <img
            src="https://img.freepik.com/free-photo/doctor-with-his-arms-crossed-white-background_1368-5790.jpg"
            alt="doctor"
            className="w-[70%] mt-12 rounded-2xl shadow-2xl border-4 border-white/10"
          />
        </div>
      </div>

      <div className="w-full lg:w-1/2 min-h-screen flex items-center justify-center bg-white p-6 sm:p-8">
        <div className="w-full max-w-[440px] py-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Đăng ký</h2>
            <p className="text-gray-500">Vui lòng nhập đầy đủ thông tin bên dưới</p>
          </div>

          <Form layout="vertical" onFinish={onFinish} size="large">
            <Form.Item
              name="ho_ten"
              rules={[{ required: true, message: "Vui lòng nhập họ và tên" }]}
            >
              <Input
                prefix={<UserOutlined className="text-gray-400 mr-2" />}
                placeholder="Họ và tên"
                className="h-[50px] rounded-xl border-gray-200 hover:border-[#2f54eb] focus:border-[#2f54eb]"
                onChange={clearError}
              />
            </Form.Item>

            <Form.Item
              name="so_dien_thoai"
              rules={[
                { required: true, message: "Vui lòng nhập số điện thoại" },
                { pattern: /^0\d{9}$/, message: "Số điện thoại không hợp lệ" },
              ]}
            >
              <Input
                prefix={<PhoneOutlined className="text-gray-400 mr-2" />}
                placeholder="Số điện thoại"
                className="h-[50px] rounded-xl border-gray-200 hover:border-[#2f54eb] focus:border-[#2f54eb]"
                onChange={clearError}
              />
            </Form.Item>

            <Form.Item
              name="email"
              rules={[
                { required: true, message: "Vui lòng nhập email" },
                { type: "email", message: "Email không đúng định dạng" },
              ]}
            >
              <Input
                prefix={<MailOutlined className="text-gray-400 mr-2" />}
                placeholder="Email"
                className="h-[50px] rounded-xl border-gray-200 hover:border-[#2f54eb] focus:border-[#2f54eb]"
                onChange={clearError}
              />
            </Form.Item>

            <Form.Item
              name="username"
              rules={[{ required: true, message: "Vui lòng nhập tên đăng nhập" }]}
            >
              <Input
                prefix={<UserOutlined className="text-gray-400 mr-2" />}
                placeholder="Tên đăng nhập"
                className="h-[50px] rounded-xl border-gray-200 hover:border-[#2f54eb] focus:border-[#2f54eb]"
                onChange={clearError}
              />
            </Form.Item>

            <Form.Item
              name="password"
              rules={[
                { required: true, message: "Vui lòng nhập mật khẩu" },
                { min: 8, message: "Mật khẩu phải có ít nhất 8 ký tự" },
                { max: 14, message: "Mật khẩu không được vượt quá 14 ký tự" },
                {
                  pattern: /^[A-Z](?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&]).+$/,
                  message: "Mật khẩu bắt đầu bằng chữ hoa, có chữ, số và ký tự đặc biệt",
                },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined className="text-gray-400 mr-2" />}
                placeholder="Mật khẩu"
                className="h-[50px] rounded-xl border-gray-200 hover:border-[#2f54eb] focus:border-[#2f54eb]"
                onChange={clearError}
              />
            </Form.Item>

            <Form.Item
              name="confirmPassword"
              dependencies={["password"]}
              rules={[
                { required: true, message: "Vui lòng xác nhận mật khẩu" },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue("password") === value) {
                      return Promise.resolve();
                    }

                    return Promise.reject(new Error("Mật khẩu xác nhận không khớp"));
                  },
                }),
              ]}
            >
              <Input.Password
                prefix={<LockOutlined className="text-gray-400 mr-2" />}
                placeholder="Xác nhận mật khẩu"
                className="h-[50px] rounded-xl border-gray-200 hover:border-[#2f54eb] focus:border-[#2f54eb]"
                onChange={clearError}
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
              Tạo tài khoản
            </Button>
          </Form>

          <div className="mt-6 text-center text-gray-500 text-sm">
            Đã có tài khoản?{" "}
            <Link to="/" className="text-[#2f54eb] font-medium hover:text-[#1d39c4]">
              Đăng nhập
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
