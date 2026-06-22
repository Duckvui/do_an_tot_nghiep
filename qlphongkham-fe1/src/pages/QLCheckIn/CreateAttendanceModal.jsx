import React, {
  useEffect,
} from "react";

import {
  Modal,
  Form,
  Select,
  DatePicker,
  TimePicker,
  message,
} from "antd";

import dayjs from "dayjs";

import {
  create,
  update,
} from "../../services/api";

export default function CreateAttendanceModal({
  open,
  onClose,
  fetchData,
  nhanViens = [],
  record = null,
}) {

  const [form] = Form.useForm();

  useEffect(() => {

    if (
      open &&
      record
    ) {

      form.setFieldsValue({

        tai_khoan_id:
          record.tai_khoan_id,

        ngay:
          record.ngay
            ? dayjs(record.ngay)
            : null,

        gio_vao:
          record.gio_vao
            ? dayjs(
                record.gio_vao,
                "HH:mm:ss"
              )
            : null,

        gio_ra:
          record.gio_ra
            ? dayjs(
                record.gio_ra,
                "HH:mm:ss"
              )
            : null,

        trang_thai:
          record.trang_thai,
      });

    } else {

      form.resetFields();
    }

  }, [
    open,
    record,
    form,
  ]);

  const handleSubmit = async () => {

    try {

      const values =
        await form.validateFields();

      const payload = {

        tai_khoan_id:
          values.tai_khoan_id,

        ngay:
          values.ngay?.format(
            "YYYY-MM-DD"
          ),

        gio_vao:
          values.gio_vao?.format(
            "HH:mm:ss"
          ),

        gio_ra:
          values.gio_ra?.format(
            "HH:mm:ss"
          ),

        trang_thai:
          values.trang_thai,
      };

      if (record) {

        await update(
          "/diem-danh",
          record.id,
          payload
        );

        message.success(
          "Cập nhật thành công"
        );

      } else {

        await create(
          "/diem-danh/admin-check-in",
          payload
        );

        message.success(
          "Tạo điểm danh thành công"
        );
      }

      form.resetFields();

      onClose();

      fetchData();

    } catch (error) {

      console.log(error);

      message.error(
        error?.response?.data?.message ||
        "Thao tác thất bại"
      );
    }
  };

  return (
    <Modal
      title={
        record
          ? "Sửa điểm danh"
          : "Tạo điểm danh"
      }
      open={open}
      onCancel={onClose}
      onOk={handleSubmit}
      okText="Lưu"
      cancelText="Hủy"
      width={600}
      destroyOnClose
    >
      <Form
        form={form}
        layout="vertical"
      >

        <Form.Item
          label="Nhân viên"
          name="tai_khoan_id"
          rules={[
            {
              required: true,
              message:
                "Chọn nhân viên",
            },
          ]}
        >
          <Select
            placeholder="Chọn nhân viên"
            disabled={!!record}
            options={nhanViens.map(
              (item) => ({
                value:
                  item.tai_khoan_id ||
                  item.id,

                label:
                  item.ho_ten ||
                  item.ten ||
                  item.name,
              })
            )}
          />
        </Form.Item>

        <Form.Item
          label="Ngày"
          name="ngay"
          rules={[
            {
              required: true,
              message:
                "Chọn ngày",
            },
          ]}
        >
          <DatePicker
            style={{
              width: "100%",
            }}
          />
        </Form.Item>

        <Form.Item
          label="Giờ vào"
          name="gio_vao"
          rules={[
            {
              required: true,
              message:
                "Chọn giờ vào",
            },
          ]}
        >
          <TimePicker
            format="HH:mm:ss"
            style={{
              width: "100%",
            }}
          />
        </Form.Item>

        <Form.Item
          label="Giờ ra"
          name="gio_ra"
        >
          <TimePicker
            format="HH:mm:ss"
            style={{
              width: "100%",
            }}
          />
        </Form.Item>

        <Form.Item
          label="Trạng thái"
          name="trang_thai"
          initialValue="Co_mat"
        >
          <Select
            options={[
              {
                value: "Co_mat",
                label: "Có mặt",
              },
              {
                value: "Di_muon",
                label: "Đi muộn",
              },
              {
                value: "Nghi_phep",
                label: "Nghỉ phép",
              },
              {
                value: "Vang",
                label: "Vắng",
              },
            ]}
          />
        </Form.Item>

      </Form>
    </Modal>
  );
}