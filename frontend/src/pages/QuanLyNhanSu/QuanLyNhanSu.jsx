import React, { useState, useEffect } from 'react';
import { Typography, Button, Input, Card, message, Modal, Space, Select, Tag } from 'antd';
import { UserAddOutlined, SearchOutlined, TeamOutlined } from '@ant-design/icons';
import { getAll, create, update, remove } from "../../services/api";
import TableNhanSu from './TableNhanSu';
import FormModalNhanSu from './FormModalNhanSu';
import AppButton from "../../components/common/AppButton";

const { Title } = Typography;

export default function QuanLyNhanSu() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modal, setModal] = useState({ open: false, isEdit: false, data: null });
  const [filters, setFilters] = useState({ text: "", role: null });

  const fetchData = async () => {
    setLoading(true);
    try {
      // Endpoint "nhansu" khớp với apiResource trong Laravel
      const res = await getAll("nhansu");
      setList(res.map(i => ({ ...i, key: i.id })));
    } catch (e) { 
      message.error("Không thể tải danh sách nhân sự"); 
    } finally { 
      setLoading(false); 
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleSave = async (values) => {
    try {
      if (modal.isEdit) {
        // Gộp ID vào endpoint để khớp với api.js 2 tham số của bạn
        await update(`nhansu/${modal.data.id}`, values);
        message.success("Cập nhật hồ sơ thành công!");
      } else {
        await create("nhansu", values);
        message.success("Thêm nhân sự mới thành công!");
      }
      setModal({ open: false, isEdit: false, data: null });
      fetchData();
    } catch (e) { 
      message.error("Lỗi khi lưu dữ liệu nhân sự!"); 
    }
  };

  const handleDelete = (id) => {
    Modal.confirm({
      title: 'Xác nhận xóa nhân sự?',
      content: 'Tài khoản hệ thống và hồ sơ nhân viên này sẽ bị xóa vĩnh viễn.',
      okText: 'Xóa ngay',
      okType: 'danger',
      onOk: async () => {
        try {
          await remove(`nhansu/${id}`);
          message.success("Đã xóa nhân sự");
          fetchData();
        } catch (e) {
          message.error("Lỗi khi xóa!");
        }
      }
    });
  };

  const filteredData = list.filter(i => {
    const matchText = i.ho_ten?.toLowerCase().includes(filters.text.toLowerCase()) || 
                     i.so_dien_thoai?.includes(filters.text);
    const matchRole = filters.role ? i.tai_khoan?.vai_tro_id === filters.role : true;
    return matchText && matchRole;
  });

  return (
    <div style={{ padding: '24px', minHeight: '100vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <Title level={2} style={{ margin: 0 }}><TeamOutlined /> QUẢN LÝ NHÂN SỰ TỔNG THỂ</Title>
      <AppButton
        icon={<UserAddOutlined />}
        onClick={() =>
        setModal({
        open: true,
        isEdit: false,
        data: null
        })
        }

        >

        Thêm nhân viên </AppButton>

      </div>

      <Card style={{ marginBottom: 16 }}>
        <Space size="large">
          <Input 
            placeholder="Tìm tên, số điện thoại..." 
            prefix={<SearchOutlined />} 
            onChange={e => setFilters({...filters, text: e.target.value})} 
            style={{ width: 300 }}
            allowClear
          />
          <Select 
            placeholder="Lọc theo vị trí" 
            style={{ width: 200 }} 
            allowClear
            onChange={val => setFilters({...filters, role: val})}
          >
            <Select.Option value={2}>Bác sĩ</Select.Option>
            <Select.Option value={3}>Lễ tân</Select.Option>
            <Select.Option value={4}>Dược sĩ</Select.Option>
            <Select.Option value={5}>Kế toán</Select.Option>
          </Select>
          <Tag color="blue" style={{ padding: '4px 12px', fontSize: '14px' }}>
            Tổng số: {filteredData.length}
          </Tag>
        </Space>
      </Card>

      <TableNhanSu 
        dataSource={filteredData} 
        loading={loading} 
        onEdit={(record) => setModal({ open: true, isEdit: true, data: record })}
        onDelete={handleDelete}
      />

      <FormModalNhanSu 
        open={modal.open}
        isEdit={modal.isEdit}
        initialValues={modal.data}
        onCancel={() => setModal({ ...modal, open: false })}
        onSave={handleSave}
      />
    </div>
  );
}