import { Modal, Form, Input, Select } from "antd";
import { TINH_THANH } from "./constants";

export const PatientModal = ({ open, editing, onCancel, onOk, form }) => (
  <Modal title={editing ? "Cập nhật bệnh nhân" : "Thêm bệnh nhân"} open={open} onCancel={onCancel} onOk={onOk} okText="Lưu" cancelText="Hủy">
    <Form form={form} layout="vertical">
      <Form.Item label="Họ tên" name="name" rules={[{ required: true, message: "Vui lòng nhập họ tên" }]}> <Input /> </Form.Item>
      <Form.Item label="Ngày sinh" name="birth"> <Input type="date" /> </Form.Item>
      <Form.Item label="Giới tính" name="gender">
        <Select> <Select.Option value="Nam">Nam</Select.Option> <Select.Option value="Nữ">Nữ</Select.Option> </Select>
      </Form.Item>
      <Form.Item label="Số điện thoại" name="phone"> <Input /> </Form.Item>
      <Form.Item name="location" label="Tỉnh/Thành phố">
        <Select showSearch placeholder="Chọn tỉnh/thành phố" optionFilterProp="children">
          {TINH_THANH.map((item) => <Select.Option key={item} value={item}>{item}</Select.Option>)}
        </Select>
      </Form.Item>
    </Form>
  </Modal>
);