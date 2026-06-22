import React, { useState } from "react";

import {
  Form,
  Input,
  Button,
  Typography,
  message
} from "antd";

import {
  UserOutlined,
  LockOutlined
} from "@ant-design/icons";

import { apiRequest } from "../../services/api";

const { Title, Text } = Typography;

const Login = () => {

  const [loading, setLoading] = useState(false);

  const [serverError, setServerError] = useState("");

  const onFinish = async (values) => {

    setLoading(true);
    setServerError("");

    try {

      const res = await apiRequest(
        "/login",
        "POST",
        values
      );

      let rawToken = res?.token;

      if (rawToken && typeof rawToken === "string") {

        const match =
          rawToken.match(/\d+\|[\w\d]+/);

        const cleanToken =
          match ? match[0] : rawToken;

        localStorage.setItem(
          "token",
          cleanToken
        );

        localStorage.setItem(
          "user",
          JSON.stringify(res.user || {})
        );

        localStorage.setItem(
          "permissions",
          JSON.stringify(
            res.permissions || []
          )
        );

        message.success("Đăng nhập thành công");
        const user = res.user;

        const role =
            user?.vai_tro;

          if (role === "benh_nhan") {

            window.location.href = "/home";

          } else {

            window.location.href = "/TongQuan";

        }
      }

    } catch (err) {

      console.log(err);

      setServerError(
        err.message ||
        "Sai tài khoản hoặc mật khẩu"
      );

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="w-screen h-screen flex overflow-hidden">

      {/* LEFT */}

      <div className="w-1/2 h-full bg-[#2f54eb] text-white px-16 py-12 flex flex-col justify-between">

        <div className="flex justify-center items-center flex-1">

          <img
            src="https://img.freepik.com/free-photo/doctor-with-his-arms-crossed-white-background_1368-5790.jpg"
            alt="doctor"
            className="w-[80%] h-auto object-contain"
          />

        </div>

        <div>

          <div className="flex items-center gap-2 mb-4">

            <div className="w-3 h-3 bg-white rounded-full"></div>
          </div>

          <Title
            level={2}
            className="!text-white !mb-3"
          >
            Nha Khoa DV
          </Title>

          <Text className="!text-gray-200 !text-base">
            Nha khoa DV nơi chăm sóc nụ cười của bạn,

          </Text>

        </div>

      </div>

      {/* RIGHT */}

      <div className="w-1/2 h-full bg-white flex items-center justify-center">

        <div className="w-[430px]">

          <div className="mb-10">

            <Text className="!text-[#2f54eb] !text-lg !font-semibold">
              Nha khoa DV xin chào!
            </Text>

            <Title
              level={1}
              className="!mb-2"
            >
              Login
            </Title>

            <Text className="!text-gray-500">
              Enter your account information
            </Text>

          </div>

          <Form
            layout="vertical"
            onFinish={onFinish}
            size="large"
          >

            <Form.Item
              name="username"
              rules={[
                {
                  required: true,
                  message:
                    "Vui lòng nhập tên đăng nhập"
                }
              ]}
            >

              <Input
                prefix={<UserOutlined />}
                placeholder="Username"
                className="h-[52px] rounded-xl"

                onChange={() =>
                  setServerError("")
                }
              />

            </Form.Item>

            <Form.Item
              name="password"
              rules={[
                {
                  required: true,
                  message:
                    "Vui lòng nhập mật khẩu"
                }
              ]}
            >

              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Password"
                className="h-[52px] rounded-xl"

                onChange={() =>
                  setServerError("")
                }
              />

            </Form.Item>

            {serverError && (

              <div className="text-red-500 mb-4 text-sm">
                {serverError}
              </div>

            )}

            <div className="flex justify-end mb-6">

              <button
                type="button"
                className="text-[#2f54eb] text-sm"
              >
                Forgot password?
              </button>

            </div>

            <Button
              type="primary"
              htmlType="submit"
              block
              loading={loading}
              className="!h-[52px] !rounded-xl !bg-[#2f54eb]"
            >
              Login
            </Button>

          </Form>

        </div>

      </div>

    </div>
  );
};

export default Login;