import React from 'react';
import { Table, Button, Tag, Space } from 'antd';
import { EditOutlined } from '@ant-design/icons';

const ThuocTable = ({ dataSource, loading, onEdit }) => {
    const columns = [
        {
            title: 'Tên Thuốc',
            dataIndex: 'ten_thuoc',
            key: 'ten_thuoc',
            render: (text) => <b>{text}</b>,
        },
        {
            title: 'Đơn Vị',
            dataIndex: 'don_vi',
            key: 'don_vi',
        },
        {
            title: 'Giá (VNĐ)',
            dataIndex: 'gia',
            key: 'gia',
            render: (gia) => Number(gia).toLocaleString() + ' đ',
        },
        {
            title: 'Số Lượng Tồn',
            dataIndex: 'so_luong_ton',
            key: 'so_luong_ton',
            render: (ton) => (
                <Tag color={ton < 10 ? 'red' : 'green'} style={{ fontSize: '14px' }}>
                    {ton}
                </Tag>
            ),
        },
        {
            title: 'Thao tác',
            key: 'action',
            align: 'center',
            render: (_, record) => (
                <Space size="middle">
                    <Button 
                        type="primary" 
                        ghost 
                        icon={<EditOutlined />} 
                        onClick={() => onEdit(record)}
                    >
                        Sửa
                    </Button>
                </Space>
            ),
        },
    ];

    return (
        <Table 
            columns={columns} 
            dataSource={dataSource} 
            loading={loading} 
            rowKey="id" 
            pagination={{ pageSize: 10 }}
            bordered
        />
    );
};

export default ThuocTable;