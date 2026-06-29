import React, { useEffect } from 'react';
import { Modal, Form, Input, Row, Col, Divider, DatePicker, Select } from 'antd';
import dayjs from 'dayjs';

const { TextArea } = Input;

const FormModalNhanSu = ({ open, isEdit, onCancel, onSave, initialValues }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (open) {
      if (isEdit && initialValues) {
        form.setFieldsValue({
          ...initialValues,
          nam_sinh: initialValues.nam_sinh ? dayjs(initialValues.nam_sinh) : null,
        });
      } else {
        form.resetFields();
      }
    }
  }, [open, isEdit, initialValues, form]);

  return (
    <Modal
      title={isEdit ? "CẬP NHẬT NHÂN SỰ" : "THÊM NHÂN SỰ MỚI"}
      open={open}
      onCancel={onCancel}
      onOk={() => form.submit()}
      width={700}
      centered
    >
      <Form form={form} layout="vertical" onFinish={onSave}>
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item label="Họ và tên" name="ho_ten" rules={[{ required: true, message: 'Bắt buộc!' }]}>
              <Input placeholder="Nguyễn Văn A" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label="Vị trí" name="vai_tro_id" rules={[{ required: true }]}>
              <Select placeholder="Chọn vị trí">
                <Select.Option value={2}>Bác sĩ</Select.Option>
                <Select.Option value={3}>Lễ tân</Select.Option>
                <Select.Option value={4}>Dược sĩ</Select.Option>
                <Select.Option value={5}>Kế toán</Select.Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item label="Số điện thoại" name="so_dien_thoai" rules={[{ required: true }]}>
              <Input placeholder="09xxxxxxxx" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label="Ngày sinh" name="nam_sinh">
              <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
            </Form.Item>
          </Col>
        </Row>
        <Form.Item label="Quê quán" name="que_quan">
          <Input placeholder="Địa chỉ" />
        </Form.Item>
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item label="Đại học" name="dai_hoc">
              <Input placeholder="Trường tốt nghiệp" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label="Chuyên môn" name="chuyen_mon">
              <Input placeholder="VD: Đa khoa" />
            </Form.Item>
          </Col>
        </Row>
        <Form.Item label="Kinh nghiệm" name="kinh_nghiem">
          <TextArea rows={3} />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default FormModalNhanSu;