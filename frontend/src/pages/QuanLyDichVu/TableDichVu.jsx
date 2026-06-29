import React from 'react';
import { Table, Button, Tag, Space, Popconfirm } from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';

const TableDichVu = ({ dataSource, loading, onEdit, onDelete }) => {

    const columns = [
        // =========================
        // TÊN DỊCH VỤ
        // =========================
        {
            title: 'Tên Dịch Vụ',
            dataIndex: 'ten_dich_vu',
            key: 'ten_dich_vu',
            render: (text) => (
                <span className="font-semibold text-slate-800 tracking-wide text-[15px]">
                    {text}
                </span>
            ),
        },

        // =========================
        // GIÁ
        // =========================
        {
            title: 'Giá (VNĐ)',
            dataIndex: 'gia',
            key: 'gia',
            width: 150,
            render: (gia) => (
                <span className="font-medium text-emerald-600 font-mono text-[15px]">
                    {Number(gia).toLocaleString()} đ
                </span>
            ),
        },

        // =========================
        // MÔ TẢ
        // =========================
        {
            title: 'Mô Tả',
            dataIndex: 'mo_ta',
            key: 'mo_ta',
            render: (text) => (
                text ? (
                    <span className="text-slate-500 line-clamp-2 max-w-[300px]">
                        {text}
                    </span>
                ) : (
                    <Tag className="bg-slate-50 border-slate-200 text-slate-400 rounded-md px-2 py-0.5">
                        Không có mô tả
                    </Tag>
                )
            ),
        },

        // =========================
        // TRẠNG THÁI
        // =========================
        {
            title: 'Trạng Thái',
            dataIndex: 'gia', // Bạn có thể đổi lại thành field trạng thái chuẩn nếu có (ví dụ: 'status' hoặc 'is_active')
            key: 'status',
            width: 140,
            render: (gia) => (
                Number(gia) > 0 ? (
                    <Tag className="bg-emerald-50 border-emerald-200 text-emerald-700 rounded-full px-3 py-0.5 font-medium m-0">
                        ● Hoạt động
                    </Tag>
                ) : (
                    <Tag className="bg-rose-50 border-rose-200 text-rose-700 rounded-full px-3 py-0.5 font-medium m-0">
                        ● Ngừng
                    </Tag>
                )
            ),
        },

        // =========================
        // ACTION
        // =========================
        {
            title: 'Thao tác',
            key: 'action',
            align: 'center',
            width: 200,
            render: (_, record) => (
                <Space size="small" className="justify-center">
                    {/* EDIT */}
                    <Button
                        type="text"
                        icon={<EditOutlined />}
                        onClick={() => onEdit(record)}
                        className="flex items-center text-blue-600 hover:text-blue-700 hover:bg-blue-50 border border-transparent hover:border-blue-200 font-medium rounded-lg transition-all duration-200"
                    >
                        Sửa
                    </Button>

                    {/* DELETE */}
                    <Popconfirm
                        title="Xóa dịch vụ"
                        description="Bạn có chắc muốn xóa dịch vụ này không?"
                        okText="Xóa"
                        cancelText="Hủy"
                        okButtonProps={{ danger: true, className: "bg-rose-600 hover:bg-rose-700" }}
                        onConfirm={() => onDelete(record.id)}
                    >
                        <Button
                            type="text"
                            danger
                            icon={<DeleteOutlined />}
                            className="flex items-center text-rose-600 hover:text-rose-700 hover:bg-rose-50 border border-transparent hover:border-rose-200 font-medium rounded-lg transition-all duration-200"
                        >
                            Xóa
                        </Button>
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden p-4">
            <Table
                columns={columns}
                dataSource={dataSource}
                loading={loading}
                rowKey="id"
                pagination={{
                    pageSize: 10,
                    className: "px-2 pt-4 !mb-0 border-t border-slate-100"
                }}
                className="custom-tailwind-table"
                // custom styling inject cho antd table header mượt hơn
                rowClassName={() => "hover:bg-slate-50/70 transition-colors duration-150"}
            />
            
            {/* CSS inline nhỏ để biến Header của Antd tiệp màu mượt mà chuẩn UI hiện đại */}
            <style jsx global>{`
                .custom-tailwind-table .ant-table-thead > tr > th {
                    background-color: #f8fafc !important; /* slate-50 */
                    color: #475569 !important; /* slate-600 */
                    font-weight: 600 !important;
                    border-bottom: 1px solid #f1f5f9 !important;
                }
                .custom-tailwind-table .ant-table-tbody > tr > td {
                    border-bottom: 1px solid #f1f5f9 !important;
                    padding: 14px 16px !important;
                }
            `}</style>
        </div>
    );
};

export default TableDichVu;