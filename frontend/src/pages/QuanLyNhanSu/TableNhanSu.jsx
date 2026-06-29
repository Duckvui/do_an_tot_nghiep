import React from 'react';
import { Table, Button, Space, Tag, Avatar, Typography, Tooltip } from 'antd';
import { 
  EditOutlined, 
  DeleteOutlined, 
  PhoneOutlined, 
  BankOutlined, 
  UserOutlined, 
  EyeOutlined 
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom'; // 1. Import hook chuyển hướng

const { Text } = Typography;

const TableNhanSu = ({ dataSource, loading, onEdit, onDelete }) => {
  const navigate = useNavigate(); // 2. Khởi tạo navigate

  const columns = [
    {
      title: 'Nhân viên',
      key: 'user',
      fixed: 'left',
      width: 220,
      render: (_, record) => (
        <Space>
          {/* Click vào Avatar để xem chi tiết */}
          <Avatar 
            src={record.hinh_anh} 
            icon={<UserOutlined />} 
            style={{ backgroundColor: '#1890ff', cursor: 'pointer' }} 
            onClick={() => navigate(`/admin/staff/${record.id}`)}
          />
          <div>
            {/* Click vào Tên để xem chi tiết */}
            <div 
              style={{ fontWeight: 'bold', color: '#1890ff', cursor: 'pointer' }}
              onClick={() => navigate(`/admin/staff/${record.id}`)}
            >
              {record.ho_ten}
            </div>
            <Text type="secondary" style={{ fontSize: '12px' }}>
              @{record.tai_khoan?.username || 'chua_co_tk'}
            </Text>
          </div>
        </Space>
      )
    },
    {
      title: 'Vị trí',
      dataIndex: ['tai_khoan', 'vai_tro_id'],
      width: 130,
      render: (roleId) => {
        const roles = {
          2: { label: 'Bác sĩ', color: 'blue' },
          3: { label: 'Lễ tân', color: 'magenta' },
          4: { label: 'Dược sĩ', color: 'green' },
          5: { label: 'thu ngân', color: 'orange' }
        };
        const config = roles[roleId] || { label: 'Nhân viên', color: 'default' };
        return <Tag color={config.color}>{config.label.toUpperCase()}</Tag>;
      }
    },
    {
      title: 'Liên hệ',
      key: 'contact',
      width: 180,
      render: (_, record) => (
        <div style={{ fontSize: '13px' }}>
          <div><PhoneOutlined /> {record.so_dien_thoai || '---'}</div>
          <div style={{ color: '#8c8c8c' }}>{record.tai_khoan?.email || 'N/A'}</div>
        </div>
      )
    },
    {
      title: 'Học vấn / Chuyên môn',
      key: 'education',
      render: (_, record) => (
        <div>
          <div style={{ fontWeight: 500 }}>{record.chuyen_mon || 'Chưa cập nhật'}</div>
          <div style={{ fontSize: '12px', color: '#8c8c8c' }}>
            <BankOutlined /> {record.dai_hoc || '---'}
          </div>
        </div>
      )
    },
    {
      title: 'Tình trạng',
      dataIndex: 'tinh_trang',
      width: 130,
      render: (status) => (
        <Tag color={status === 'Đang làm việc' ? 'processing' : 'error'}>
          {status || 'Đang làm việc'}
        </Tag>
      )
    },
    {
      title: 'Hành động',
      key: 'action',
      fixed: 'right',
      width: 150, // Tăng nhẹ độ rộng để chứa 3 nút
      align: 'center',
      render: (_, record) => (
        <Space size="small">
          {/* Thêm nút Xem chi tiết bằng Icon Mắt */}
          <Tooltip title="Xem chi tiết">
            <Button 
              type="text" 
              icon={<EyeOutlined style={{ color: '#52c41a' }} />} 
              onClick={() => navigate(`/admin/staff/${record.id}`)} 
            />
          </Tooltip>
          <Tooltip title="Sửa">
            <Button 
              type="text" 
              icon={<EditOutlined style={{ color: '#1890ff' }} />} 
              onClick={() => onEdit(record)} 
            />
          </Tooltip>
          <Tooltip title="Xóa">
            <Button 
              type="text" 
              danger 
              icon={<DeleteOutlined />} 
              onClick={() => onDelete(record.id)} 
            />
          </Tooltip>
        </Space>
      )
    }
  ];

  return (
    <Table 
      columns={columns} 
      dataSource={dataSource} 
      loading={loading} 
      rowKey="id" 
      scroll={{ x: 1000 }}
      pagination={{ pageSize: 8, showTotal: (total) => `Tổng số ${total} nhân viên` }}
      style={{ backgroundColor: '#fff', borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
    />
  );
};

export default TableNhanSu;