import React, { useState } from "react";
import {
  Card,
  Form,
  Input,
  Button,
  Typography,
  message,
  Space,
} from "antd";

import {
  LockOutlined,
  EyeInvisibleOutlined,
  EyeTwoTone,
  ArrowLeftOutlined,
} from "@ant-design/icons";

import { useNavigate } from "react-router-dom";

import { updateDirect } from "../../services/api";

const { Title, Text } = Typography;

export default function DoiMatKhau() {

  const [loading, setLoading] = useState(false);

  const [form] = Form.useForm();

  const navigate = useNavigate();

  // =========================
  // SUBMIT
  // =========================

  const onFinish = async (values) => {

    try {

      setLoading(true);

      const res = await updateDirect(
        "/reset-password",
        {

          old_password:
            values.currentPassword,

          new_password:
            values.newPassword,
        }
      );

      message.success(
        res.message ||
        "Đổi mật khẩu thành công!"
      );

      // reset form
      form.resetFields();

      // quay lại trang trước
      setTimeout(() => {

        navigate(-1);

      }, 1200);

    } catch (err) {

      message.error(
        err.message ||
        "Đổi mật khẩu thất bại!"
      );

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">

      <Card
        className="w-full max-w-md shadow-xl rounded-2xl border-0"
        bodyStyle={{ padding: "32px" }}
      >

        {/* BACK */}

        <button
          onClick={() => navigate(-1)}
          className="
            flex items-center gap-2
            text-slate-500
            hover:text-blue-600
            mb-6
            transition
          "
        >
          <ArrowLeftOutlined />

          Quay lại
        </button>

        {/* HEADER */}

        <div className="text-center mb-8">

          <div className="
            w-16 h-16
            bg-blue-100
            rounded-full
            flex
            items-center
            justify-center
            mx-auto
            mb-4
          ">

            <LockOutlined className="text-2xl text-blue-600" />

          </div>

          <Title level={3} className="!mb-1">
            Đổi mật khẩu
          </Title>

          <Text type="secondary">
            Vui lòng nhập mật khẩu mới của bạn
          </Text>

        </div>

        {/* FORM */}

        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
        >

          {/* MẬT KHẨU CŨ */}

          <Form.Item
            label="Mật khẩu hiện tại"
            name="currentPassword"
            rules={[
              {
                required: true,
                message:
                  "Vui lòng nhập mật khẩu hiện tại!",
              },
            ]}
          >

            <Input.Password
              size="large"
              placeholder="Nhập mật khẩu hiện tại"
              iconRender={(visible) =>
                visible
                  ? <EyeTwoTone />
                  : <EyeInvisibleOutlined />
              }
            />

          </Form.Item>

          {/* MẬT KHẨU MỚI */}

          <Form.Item
            label="Mật khẩu mới"
            name="newPassword"
            rules={[
              {
                required: true,
                message:
                  "Vui lòng nhập mật khẩu mới!",
              },

              {
                min: 7,
                message:
                  "Mật khẩu tối thiểu 7 ký tự!",
              },

              {
                pattern:
                  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{7,15}$/,

                message:
                  "Phải có chữ hoa, chữ thường, số và ký tự đặc biệt!",
              },
            ]}
          >

            <Input.Password
              size="large"
              placeholder="Nhập mật khẩu mới"
              iconRender={(visible) =>
                visible
                  ? <EyeTwoTone />
                  : <EyeInvisibleOutlined />
              }
            />

          </Form.Item>

          {/* XÁC NHẬN MẬT KHẨU */}

          <Form.Item
            label="Xác nhận mật khẩu"
            name="confirmPassword"

            dependencies={[
              "newPassword"
            ]}

            rules={[

              {
                required: true,
                message:
                  "Vui lòng xác nhận mật khẩu!",
              },

              ({ getFieldValue }) => ({

                validator(_, value) {

                  if (
                    !value ||
                    getFieldValue(
                      "newPassword"
                    ) === value
                  ) {

                    return Promise.resolve();
                  }

                  return Promise.reject(
                    new Error(
                      "Mật khẩu xác nhận không khớp!"
                    )
                  );
                },
              }),
            ]}
          >

            <Input.Password
              size="large"
              placeholder="Nhập lại mật khẩu mới"
              iconRender={(visible) =>
                visible
                  ? <EyeTwoTone />
                  : <EyeInvisibleOutlined />
              }
            />

          </Form.Item>

          {/* BUTTON */}

          <Space
            direction="vertical"
            className="w-full"
          >

            <Button
              type="primary"
              htmlType="submit"
              size="large"
              loading={loading}
              className="
                w-full
                h-11
                rounded-xl
                text-base
                font-medium
              "
            >
              Đổi mật khẩu
            </Button>

            <Button
              size="large"
              className="w-full h-11 rounded-xl"
              onClick={() => navigate(-1)}
            >
              Quay lại
            </Button>

          </Space>

        </Form>

      </Card>
    </div>
  );
}