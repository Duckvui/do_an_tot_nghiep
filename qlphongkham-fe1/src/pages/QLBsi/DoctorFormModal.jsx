import React, { useEffect } from 'react';
import { Modal, Form, Input, Row, Col, Divider } from 'antd';
import { UserOutlined, MailOutlined, LockOutlined, PhoneOutlined } from '@ant-design/icons';

const DoctorFormModal = ({ open, isEdit, onCancel, onSave, initialValues }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (open) {
      if (isEdit) {
        form.setFieldsValue(initialValues);
      } else {
        form.resetFields();
      }
    }
  }, [open, isEdit, initialValues, form]);

  return (
    <Modal
      title={isEdit ? "CẬP NHẬT THÔNG TIN BÁC SĨ" : "THÊM BÁC SĨ MỚI"}
      open={open}
      onCancel={onCancel}
      onOk={() => form.submit()}
      width={650}
      okText={isEdit ? "Cập nhật" : "Tạo mới"}
      cancelText="Hủy"
      centered
    >
      <Form form={form} layout="vertical" onFinish={onSave}>
        <Divider orientation="left" plain>Thông tin bác sĩ</Divider>
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item 
              label="Họ và tên" 
              name="ho_ten" 
              rules={[{ required: true, message: 'Vui lòng nhập họ tên!' }]}
            >
              <Input prefix={<UserOutlined />} placeholder="Ví dụ: BS. Nguyễn Văn A" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item 
              label="Chuyên khoa" 
              name="chuyen_khoa" 
              rules={[{ required: true, message: 'Vui lòng nhập chuyên khoa!' }]}
            >
              <Input placeholder="Ví dụ: Răng Hàm Mặt" />
            </Form.Item>
          </Col>
        </Row>
        
        <Form.Item label="Số điện thoại" name="so_dien_thoai">
          <Input prefix={<PhoneOutlined />} placeholder="09xxxxxxxx" />
        </Form.Item>

        {!isEdit && (
          <>
            <Divider orientation="left" plain>Tài khoản hệ thống</Divider>
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item 
                  label="Tên đăng nhập" 
                  name="username" 
                  rules={[{ required: true, message: 'Bắt buộc nhập tên đăng nhập!' }]}
                >
                  <Input placeholder="username_bacsi" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item 
                  label="Mật khẩu" 
                  name="password" 
                  rules={[{ required: true, message: 'Bắt buộc nhập mật khẩu!' }]}
                >
                  <Input.Password prefix={<LockOutlined />} placeholder="******" />
                </Form.Item>
              </Col>
            </Row>
            <Form.Item 
              label="Email liên hệ" 
              name="email" 
              rules={[{ required: true, type: 'email', message: 'Vui lòng nhập email hợp lệ!' }]}
            >
              <Input prefix={<MailOutlined />} placeholder="bacsi@example.com" />
            </Form.Item>
          </>
        )}
      </Form>
    </Modal>
  );
};

export default DoctorFormModal;