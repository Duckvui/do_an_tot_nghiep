import {
  Modal,
  Form,
  Input,
  Select
} from "antd";

import { tinhThanh }
from "./constants";

const { Option } = Select;

export default function FormBN({
  open,
  editing,
  form,
  onSubmit,
  onCancel
}) {
  return (
    <Modal
      title={
        editing
          ? "Cập nhật bệnh nhân"
          : "Thêm bệnh nhân"
      }
      open={open}
      onOk={onSubmit}
      onCancel={onCancel}
      okText="Lưu"
      cancelText="Hủy"
    >
      <Form
        form={form}
        layout="vertical"
      >
        <Form.Item
          label="Họ tên"
          name="name"
          rules={[
            {
              required: true,
              message:
                "Vui lòng nhập họ tên"
            }
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Ngày sinh"
          name="birth"
        >
          <Input type="date" />
        </Form.Item>

        <Form.Item
          label="Giới tính"
          name="gender"
        >
          <Select>
            <Option value="Nam">
              Nam
            </Option>

            <Option value="Nữ">
              Nữ
            </Option>
          </Select>
        </Form.Item>

        <Form.Item
          label="Số điện thoại"
          name="phone"
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Tỉnh/Thành phố"
          name="location"
        >
          <Select
            showSearch
            optionFilterProp="children"
          >
            {tinhThanh.map((item) => (
              <Option
                key={item}
                value={item}
              >
                {item}
              </Option>
            ))}
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  );
}