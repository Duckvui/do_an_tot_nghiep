import { useEffect, useState } from "react";

import {
  Card,
  Form,
  Input,
  Button,
  Upload,
  Avatar,
  DatePicker,
  Select,
  message,
  Spin
} from "antd";

import {
  UploadOutlined,
  UserOutlined,
  ArrowLeftOutlined
} from "@ant-design/icons";

import dayjs from "dayjs";

import {
  apiRequest
} from "../../services/api";

export default function ThongTinCaNhan() {

  // ======================================================
  // STATE
  // ======================================================

  const [form] =
    Form.useForm();

  const [avatarPreview, setAvatarPreview] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [fileToUpload, setFileToUpload] =
    useState(null);

  // ======================================================
  // LOAD PROFILE
  // ======================================================

  useEffect(() => {

    const userData =
      localStorage.getItem("user");

    if (!userData) {

      setLoading(false);

      return;
    }

    const user =
      JSON.parse(userData);

    const userId =
      user.id;

    if (!userId) {

      setLoading(false);

      return;
    }

    apiRequest(
      "/me",
      "GET"
    )

    .then((res) => {

      if (res) {

        form.setFieldsValue({

          ho_ten:
            res.ho_ten,

          email:
            res.email,

          so_dien_thoai:
            res.so_dien_thoai,

          gioi_tinh:
            res.gioi_tinh,

          dia_chi:
            res.dia_chi,

          ngay_sinh:
            res.ngay_sinh
              ? dayjs(
                  res.ngay_sinh
                )
              : null,
        });

        setAvatarPreview(
          res.avatar_url
        );
      }
    })

    .catch(() =>

      message.error(
        "Không thể tải thông tin cá nhân"
      )
    )

    .finally(() =>
      setLoading(false)
    );

  }, [form]);

  // ======================================================
  // UPLOAD IMAGE
  // ======================================================

  const handleUpload = (
    info
  ) => {

    const file =
      info.file.originFileObj
      || info.file;

    if (file) {

      setAvatarPreview(
        URL.createObjectURL(file)
      );

      setFileToUpload(file);
    }
  };

  // ======================================================
  // SUBMIT UPDATE
  // ======================================================

  const onFinish = async (
    values
  ) => {

    try {

      const formData =
        new FormData();

      formData.append(
        "ho_ten",
        values.ho_ten || "duccc"
      );

      formData.append(
        "email",
        values.email || ""
      );

      formData.append(
        "so_dien_thoai",
        values.so_dien_thoai || ""
      );

      formData.append(
        "gioi_tinh",
        values.gioi_tinh || ""
      );

      formData.append(
        "dia_chi",
        values.dia_chi || ""
      );

      if (
        values.ngay_sinh
      ) {

        formData.append(

          "ngay_sinh",

          values.ngay_sinh.format(
            "YYYY-MM-DD"
          )
        );
      }

      if (fileToUpload) {

        formData.append(
          "avatar",
          fileToUpload
        );
      }

      const res =
        await apiRequest(

          "/me/update",

          "POST",

          formData
        );

      if (
        res.status === "success"
      ) {

        message.success(
          "Cập nhật thành công!"
        );

        const user =
          JSON.parse(

            localStorage.getItem(
              "user"
            )
          );

        const newUser = {

          ...user,

          ho_ten:
            res.user
            ?.HoSoCaNhan
            ?.ho_ten,

          avatar_url:
            res.avatar_url,
        };

        localStorage.setItem(

          "user",

          JSON.stringify(
            newUser
          )
        );

        if (
          res.avatar_url
        ) {

          setAvatarPreview(
            res.avatar_url
          );
        }

        setFileToUpload(null);
      }

    } catch (err) {

      console.error(err);

      message.error(
        "Lỗi cập nhật!"
      );
    }
  };

  // ======================================================
  // UI
  // ======================================================

  return (

    <div
      className="
        min-h-screen
        bg-slate-50
        p-6
      "
    >

      <Card

        bordered={false}

        className="
          max-w-5xl
          mx-auto
          rounded-3xl
          shadow-sm
        "
      >

        {/* =========================
            BACK BUTTON
        ========================= */}

        <div
          className="
            flex
            items-center
            mb-6
          "
        >

          <Button

            type="text"

            icon={
              <ArrowLeftOutlined />
            }

            onClick={() =>
              window.history.back()
            }

            className="
              rounded-xl
              h-10
              px-4
              text-slate-600
              hover:!bg-slate-100
              font-medium
            "
          >

            Quay lại

          </Button>

        </div>

        {/* =========================
            HEADER
        ========================= */}

        <div
          className="
            flex
            items-center
            justify-between
            flex-wrap
            gap-4
            mb-8
          "
        >

          <div>

            <h1
              className="
                text-3xl
                font-bold
                text-slate-800
                mb-1
              "
            >

              Thông tin cá nhân

            </h1>

            <p
              className="
                text-slate-500
              "
            >

              Cập nhật hồ sơ cá nhân của bạn

            </p>

          </div>

        </div>

        {/* =========================
            FORM
        ========================= */}

        <Spin spinning={loading}>

          <Form

            form={form}

            layout="vertical"

            onFinish={onFinish}
          >

            {/* =========================
                AVATAR
            ========================= */}

            <div
              className="
                flex
                items-center
                gap-6
                mb-8
                flex-wrap
              "
            >

              <Avatar

                size={120}

                src={avatarPreview}

                icon={
                  <UserOutlined />
                }

                className="
                  border-4
                  border-white
                  shadow-lg
                "

                style={{
                  objectFit: "cover"
                }}
              />

              <div>

                <Upload

                  showUploadList={false}

                  beforeUpload={() => false}

                  onChange={handleUpload}

                  accept="image/*"
                >

                  <Button

                    className="
                      rounded-xl
                      h-11
                      px-5
                      font-medium
                    "
                  >

                    Chọn ảnh mới

                  </Button>

                </Upload>

                <p
                  className="
                    text-xs
                    text-slate-400
                    mt-2
                  "
                >

                  PNG, JPG tối đa 5MB

                </p>

              </div>

            </div>

            {/* =========================
                GRID
            ========================= */}

            <div
              className="
                grid
                grid-cols-1
                md:grid-cols-2
                gap-5
              "
            >

              {/* HỌ TÊN */}

              <Form.Item

                name="ho_ten"

                label="Họ tên"

                rules={[
                  {
                    required: true
                  }
                ]}
              >

                <Input

                  placeholder="Nhập họ tên"

                  className="
                    h-11
                    rounded-xl
                  "
                />

              </Form.Item>

              {/* EMAIL */}

              <Form.Item

                name="email"

                label="Email"
              >

                <Input

                  placeholder="Nhập email"

                  className="
                    h-11
                    rounded-xl
                  "
                />

              </Form.Item>

              {/* PHONE */}

              <Form.Item

                name="so_dien_thoai"

                label="Số điện thoại"
              >

                <Input

                  placeholder="Nhập số điện thoại"

                  className="
                    h-11
                    rounded-xl
                  "
                />

              </Form.Item>

              {/* NGÀY SINH */}

              <Form.Item

                name="ngay_sinh"

                label="Ngày sinh"
              >

                <DatePicker

                  style={{
                    width: "100%"
                  }}

                  format="DD/MM/YYYY"

                  className="
                    h-11
                    rounded-xl
                  "
                />

              </Form.Item>

              {/* GIỚI TÍNH */}

              <Form.Item

                name="gioi_tinh"

                label="Giới tính"
              >

                <Select

                  placeholder="Chọn giới tính"

                  className="
                    custom-select
                  "
                >

                  <Select.Option value="Nam">

                    Nam

                  </Select.Option>

                  <Select.Option value="Nữ">

                    Nữ

                  </Select.Option>

                  <Select.Option value="Khác">

                    Khác

                  </Select.Option>

                </Select>

              </Form.Item>

              {/* ĐỊA CHỈ */}

              <Form.Item

                name="dia_chi"

                label="Địa chỉ"
              >

                <Input

                  placeholder="Nhập địa chỉ"

                  className="
                    h-11
                    rounded-xl
                  "
                />

              </Form.Item>

            </div>

            {/* =========================
                BUTTON
            ========================= */}

            <Form.Item
              className="mt-6"
            >

              <Button

                type="primary"

                htmlType="submit"

                size="large"

                className="
                  h-12
                  px-8
                  rounded-2xl
                  font-semibold
                  shadow-md
                  !bg-indigo-500
                  hover:!bg-indigo-600
                  !border-none
                "
              >

                Lưu thay đổi

              </Button>

            </Form.Item>

          </Form>

        </Spin>

      </Card>

    </div>
  );
}