import React, { useState, useEffect } from 'react';
import { getAll, create, update, remove, apiRequest } from '../services/api';
import {
    Typography, message, Card, Table, Button, Space, Modal, Input, Select, Tag
} from 'antd';
import {
    EditOutlined, DeleteOutlined, LockOutlined, SafetyCertificateOutlined, 
    PlusOutlined, CheckCircleOutlined
} from '@ant-design/icons';
import AppButton from "../../src/components/common/AppButton";
const { Title } = Typography;
const { Option } = Select;

const QuanLyTaiKhoan = () => {
    const [list, setList] = useState([]);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState("");
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState({ username: "", password: "", email: "", vai_tro_id: 1 });
    const [isPermModalVisible, setIsPermModalVisible] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [selectedRole, setSelectedRole] = useState(1);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const res = await getAll("/taikhoan");
            setList(Array.isArray(res.data) ? res.data : []);
        } catch (err) {
            message.error(err.message || "Không thể tải danh sách tài khoản");
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        try {
            if (editing) {
                await update("taikhoan", editing, form);
                message.success("Cập nhật thành công!");
            } else {
                await create("taikhoan", form);
                message.success("Thêm mới thành công!");
            }
            setIsModalVisible(false);
            setEditing(null);
            setForm({ username: "", password: "", email: "", vai_tro_id: 1 });
            fetchData();
        } catch (err) {
            message.error(err.message || "Có lỗi xảy ra khi lưu");
        }
    };

    const handleToggleStatus = async (id, currentStatus) => {
        const newStatus = currentStatus === 'hoat_dong' ? 'vo_hieu_hoa' : 'hoat_dong';
        try {
            await apiRequest(`taikhoan/${id}/trang-thai`, "PUT", { trang_thai: newStatus });
            message.success("Đã cập nhật trạng thái");
            fetchData();
        } catch (err) {
            message.error("Lỗi cập nhật trạng thái");
        }
    };

    const handleResetPass = (id) => {
        Modal.confirm({
            title: 'Reset mật khẩu',
            content: 'Mật khẩu sẽ được đưa về mặc định: vd@2026',
            onOk: async () => {
                try {
                    await apiRequest(`taikhoan/reset-password/${id}`, "PUT");
                    message.success("Đã reset mật khẩu thành công");
                } catch (err) {
                    message.error(err.message || "Reset thất bại");
                }
            }
        });
    };

    const openPermissionModal = async (id) => {
        setSelectedUser(id);
        try {
            const data = await apiRequest(`taikhoan/${id}/quyen`, "GET");
            setSelectedRole(data.vai_tro_id || 1);
            setIsPermModalVisible(true);
        } catch (err) {
            message.error("Không thể lấy thông tin quyền");
        }
    };

    const columns = [
        { title: 'ID', dataIndex: 'id', key: 'id', width: 70 },
        { title: 'Username', dataIndex: 'username' },
        { title: 'Email', dataIndex: 'email' },
        {
            title: 'Trạng thái',
            dataIndex: 'trang_thai',
            render: (status) => (
                <Tag color={status === 'hoat_dong' ? 'success' : 'error'}>
                    {status === 'hoat_dong' ? 'Hoạt động' : 'Vô hiệu hóa'}
                </Tag>
            )
        },
        {
            title: 'Vai trò',
            dataIndex: 'vai_tro_id',
            render: (roleId, record) => {
                const roles = { 1: 'volcano', 2: 'blue', 3: 'cyan', 4: 'orange', 5: 'green', 6: 'purple' };
                const tenVaiTro = record.vai_tro?.ten_vai_tro || `Role ${roleId}`;
                return <Tag color={roles[roleId]}>{tenVaiTro}</Tag>;
            }
        },
        {
            title: 'Hành động',
            render: (_, record) => (
                <Space>
                    <Button icon={<EditOutlined />} onClick={() => {
                        setEditing(record.id);
                        setForm({ username: record.username, password: "", email: record.email, vai_tro_id: record.vai_tro_id });
                        setIsModalVisible(true);
                    }} />
                    
                    {record.trang_thai === 'hoat_dong' ? (
                        <Button danger icon={<DeleteOutlined />} onClick={() => handleToggleStatus(record.id, record.trang_thai)} title="Vô hiệu hóa" />
                    ) : (
                        <Button type="primary" icon={<CheckCircleOutlined />} onClick={() => handleToggleStatus(record.id, record.trang_thai)} title="Kích hoạt" />
                    )}

                    <Button icon={<LockOutlined />} onClick={() => handleResetPass(record.id)}>Reset</Button>
                    <Button type="primary" ghost icon={<SafetyCertificateOutlined />} onClick={() => openPermissionModal(record.id)}>Quyền</Button>
                </Space>
            )
        }
    ];

    return (
        <div style={{ padding: '20px' }}>
            <Title level={3}>QUẢN LÝ TÀI KHOẢN HỆ THỐNG</Title>
            <Card style={{ marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Space>
                        <Input placeholder="Tìm kiếm username..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: 250 }} />
                        <Select placeholder="Lọc vai trò" style={{ width: 150 }} onChange={v => setRoleFilter(v || "")} allowClear>
                            <Option value="1">Admin</Option><Option value="2">Bác sĩ</Option><Option value="3">Lễ tân</Option>
                            <Option value="4">Dược sĩ</Option><Option value="5">Thu ngân</Option><Option value="6">Bệnh nhân</Option>
                        </Select>
                    </Space>
                    <AppButton
                        icon={<PlusOutlined />}
                        onClick={() => {
                            setEditing(null);
                            setIsModalVisible(true);
                        }}
                    >
                        Thêm tài khoản
                    </AppButton>
                </div>
            </Card>

            <Table columns={columns} dataSource={list.filter(item => item.username?.toLowerCase().includes(search.toLowerCase()) && (roleFilter === "" || item.vai_tro_id == roleFilter))} rowKey="id" loading={loading} bordered />

            <Modal title={editing ? "Cập nhật" : "Thêm mới"} open={isModalVisible} onOk={handleSave} onCancel={() => setIsModalVisible(false)}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '10px' }}>
                    <Input placeholder="Username" value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} />
                    <Input.Password placeholder={editing ? "Để trống nếu không đổi mật khẩu" : "Password"} value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
                    <Input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                </div>
            </Modal>

            <Modal 
                title="Phân quyền chi tiết" 
                open={isPermModalVisible} 
                onCancel={() => setIsPermModalVisible(false)} 
                onOk={async () => {
                    try {
                        await apiRequest(`taikhoan/${selectedUser}/quyen`, "PUT", { vai_tro_id: selectedRole });
                        message.success("Cập nhật vai trò thành công");
                        setIsPermModalVisible(false);
                        fetchData();
                    } catch (err) {
                        message.error("Lỗi: " + (err.response?.data?.message || "Vui lòng kiểm tra lại"));
                    }
                }}
            >
                <Select
                    style={{ width: "100%" }}
                    value={selectedRole}
                    onChange={(value) => setSelectedRole(value)}
                    options={[
                        { value: 1, label: "Admin" },
                        { value: 2, label: "Bác sĩ" },
                        { value: 3, label: "Lễ tân" },
                        { value: 4, label: "Dược sĩ" },
                        { value: 5, label: "Thu ngân" },
                        { value: 6, label: "Bệnh nhân" }
                    ]}
                />
            </Modal>
        </div>
    );
};

export default QuanLyTaiKhoan;