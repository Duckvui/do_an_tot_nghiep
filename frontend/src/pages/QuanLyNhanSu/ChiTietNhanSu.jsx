import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Descriptions, Button, Spin, Typography, Space, Divider, message } from 'antd';
import { ArrowLeftOutlined, EditOutlined, TeamOutlined } from '@ant-design/icons';
import { getOne } from "../../services/api";
import AppButton from "../../components/common/AppButton";
import dayjs from 'dayjs';

const { Title } = Typography;

const ChiTietNhanSu = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDetail = async () => {
      try {
        const res = await getOne("nhansu", id);
        setData(res);
      } catch (e) {
        message.error("Không tìm thấy thông tin nhân sự");
        navigate('/admin/staff'); // Quay lại nếu lỗi
      } finally {
        setLoading(false);
      }
    };
    loadDetail();
  }, [id, navigate]);

  if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}><Spin size="large" /></div>;

  return (
    <div style={{ padding: '24px' }}>
      <Button 
        icon={<ArrowLeftOutlined />} 
        onClick={() => navigate('/admin/staff')} 
        style={{ marginBottom: 16 }}
      >
        Quay lại danh sách
      </Button>

      <Card>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Title level={3} style={{ margin: 0 }}>
            <TeamOutlined /> CHI TIẾT HỒ SƠ: {data?.ho_ten?.toUpperCase()}
          </Title>
          <Button type="primary" icon={<EditOutlined />}>Chỉnh sửa</Button>
        </div>
        
        <Divider />

        <Descriptions bordered column={{ xxl: 3, xl: 3, lg: 2, md: 2, sm: 1, xs: 1 }}>
          <Descriptions.Item label="Mã nhân viên">{data?.id}</Descriptions.Item>
          <Descriptions.Item label="Họ và tên" span={2}><b>{data?.ho_ten}</b></Descriptions.Item>
          
          <Descriptions.Item label="Số điện thoại">{data?.so_dien_thoai}</Descriptions.Item>
          <Descriptions.Item label="Email">{data?.tai_khoan?.email || '---'}</Descriptions.Item>
          <Descriptions.Item label="Vị trí">
             {data?.tai_khoan?.vai_tro?.ten_vai_tro || 'Nhân viên'}
          </Descriptions.Item>

          <Descriptions.Item label="Ngày sinh">
            {data?.nam_sinh ? dayjs(data.nam_sinh).format('DD/MM/YYYY') : '---'}
          </Descriptions.Item>
          <Descriptions.Item label="Quê quán" span={2}>{data?.que_quan || '---'}</Descriptions.Item>

          <Descriptions.Item label="Trình độ đại học">{data?.dai_hoc}</Descriptions.Item>
          <Descriptions.Item label="Chuyên môn" span={2}>{data?.chuyen_mon}</Descriptions.Item>

          <Descriptions.Item label="Kinh nghiệm làm việc" span={3}>
            <div style={{ whiteSpace: 'pre-line' }}>{data?.kinh_nghiem || 'Chưa có thông tin ghi chú.'}</div>
          </Descriptions.Item>
        </Descriptions>
      </Card>
    </div>
  );
};

export default ChiTietNhanSu;