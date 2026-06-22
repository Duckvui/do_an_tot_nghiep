import React from 'react';
import { Table, Button, Space, Tag } from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';

const DoctorTable = ({ dataSource, loading, onEdit, onDelete }) => {
  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 70 },
    { 
      title: 'Họ tên bác sĩ', 
      dataIndex: 'ho_ten', 
      key: 'ho_ten', 
      render: (text) => <b>{text}</b> 
    },
    { 
      title: 'Chuyên khoa', 
      dataIndex: 'chuyen_khoa', 
      key: 'chuyen_khoa', 
      render: (text) => <Tag color="blue">{text?.toUpperCase()}</Tag> 
    },
    { title: 'Số điện thoại', dataIndex: 'so_dien_thoai', key: 'so_dien_thoai' },
    { 
      title: 'Tài khoản', 
      dataIndex: ['tai_khoan', 'username'], 
      key: 'username', 
      render: (text) => text ? <Tag color="purple">@{text}</Tag> : "N/A"
    },
    {
      title: 'Hành động',
      key: 'action',
      width: 120,
      render: (_, record) => (
        <Space>
          <Button size="small" icon={<EditOutlined />} onClick={() => onEdit(record)} />
          <Button size="small" danger icon={<DeleteOutlined />} onClick={() => onDelete(record.id)} />
        </Space>
      ),
    },
  ];

  return (
    <Table 
      columns={columns} 
      dataSource={dataSource} 
      loading={loading} 
      bordered 
      pagination={{ pageSize: 10 }}
    />
  );
};

export default DoctorTable;