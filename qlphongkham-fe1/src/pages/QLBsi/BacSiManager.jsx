import React, { useState, useEffect } from 'react';
import { Typography, Button, Input, Card, message, Modal } from 'antd';
import { PlusOutlined, SearchOutlined, MedicineBoxOutlined } from '@ant-design/icons';
import { getAll, create, update, remove } from "../../services/api";
import DoctorTable from './DoctorTable';
import DoctorFormModal from './DoctorFormModal';

const { Title } = Typography;

export default function BacSiManager() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modal, setModal] = useState({ open: false, isEdit: false, data: null });
  const [searchText, setSearchText] = useState("");

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await getAll("bacsi");
      setList(res.map(i => ({ ...i, key: i.id })));
    } catch (e) { 
      message.error("Lỗi tải dữ liệu bác sĩ"); 
    } finally { 
      setLoading(false); 
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleSave = async (values) => {
    try {
      if (modal.isEdit) {
        // FIX: Gộp ID vào tham số đầu tiên để khớp với hàm update(endpoint, data) của bạn
        await update(`bacsi/${modal.data.id}`, values);
        message.success("Cập nhật bác sĩ thành công!");
      } else {
        await create("bacsi", values);
        message.success("Thêm bác sĩ mới thành công!");
      }
      
      setModal({ open: false, isEdit: false, data: null });
      fetchData();
    } catch (e) { 
      message.error(e.message || "Lỗi khi lưu dữ liệu!"); 
    }
  };

  const handleDelete = (id) => {
    Modal.confirm({
      title: 'Xác nhận xóa bác sĩ?',
      content: 'Dữ liệu bác sĩ và tài khoản liên quan sẽ bị xóa vĩnh viễn.',
      okText: 'Xóa',
      okType: 'danger',
      onOk: async () => {
        try {
          // FIX: Gộp ID vào tham số đầu tiên để khớp với hàm remove(endpoint)
          await remove(`bacsi/${id}`);
          message.success("Đã xóa bác sĩ");
          fetchData();
        } catch (e) {
          message.error("Không thể xóa bác sĩ này!");
        }
      }
    });
  };

  const filteredData = list.filter(i => 
    i.ho_ten.toLowerCase().includes(searchText.toLowerCase()) ||
    i.chuyen_khoa.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
        <Title level={3}><MedicineBoxOutlined /> QUẢN LÝ BÁC SĨ</Title>
        <Button 
          type="primary" 
          icon={<PlusOutlined />} 
          onClick={() => setModal({ open: true, isEdit: false, data: null })}
        >
          Thêm bác sĩ
        </Button>
      </div>

      <Card style={{ marginBottom: 20 }}>
        <Input 
          placeholder="Tìm bác sĩ theo tên hoặc chuyên khoa..." 
          prefix={<SearchOutlined />} 
          onChange={e => setSearchText(e.target.value)} 
          style={{ width: 350 }}
          allowClear
        />
      </Card>

      <DoctorTable 
        dataSource={filteredData} 
        loading={loading} 
        onEdit={(record) => setModal({ open: true, isEdit: true, data: record })}
        onDelete={handleDelete}
      />

      <DoctorFormModal 
        open={modal.open}
        isEdit={modal.isEdit}
        initialValues={modal.data}
        onCancel={() => setModal({ ...modal, open: false })}
        onSave={handleSave}
      />
    </div>
  );
}