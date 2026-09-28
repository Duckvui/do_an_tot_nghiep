import React, { useState, useEffect, useCallback } from 'react';
import { Typography, Table, Button, Input, Modal, Form, Select, Space, Tag, Card, message, Row, Col, TimePicker, DatePicker } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, ClockCircleOutlined, SearchOutlined, UserOutlined, PhoneOutlined } from '@ant-design/icons';
import { useNavigate } from "react-router-dom";
import { getAll, create, update, remove } from "../services/api";
import dayjs from 'dayjs';
import "../../src/pages/QuanLyThongTinCaNhan/echo"
import AppTable from "../../src/components/common/AppTable";
const { Title, Text } = Typography;
const { Option } = Select;

export default function TiepDon() {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [list, setList] = useState([]);
  const [serviceList, setServiceList] = useState([]);
  const [roomList, setRoomList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [getDsachBenhNhanChoKham, setGetDsachBenhNhanChoKham] = useState([]);
  const [loaiTiepDon, setLoaiTiepDon] = useState("vang_lai");
  const [benhNhanList, setBenhNhanList] = useState([]);
  const tinhThanh = ["An Giang", "Bắc Ninh", "Cà Mau", "Cao Bằng", "Đắk Lắk", "Điện Biên", "Đồng Nai", "Đồng Tháp", "Gia Lai", "Hà Nội", "Hà Tĩnh", "Hải Phòng", "Hưng Yên", "Khánh Hòa", "Lai Châu", "Lâm Đồng", "Lạng Sơn", "Lào Cai", "Nghệ An", "Ninh Bình", "Phú Thọ", "Quảng Ngãi", "Quảng Ninh", "Quảng Trị", "Sơn La", "Tây Ninh", "Thái Nguyên", "Thanh Hóa", "Thành phố Hồ Chí Minh", "Thành phố Cần Thơ", "Thành phố Đà Nẵng", "Tuyên Quang", "Vĩnh Long", "Huế"];
  const fetchBenhNhan = async () => {
  try {

      const res = await getAll("benh-nhan");

      setBenhNhanList(Array.isArray(res) ? res : []);

    } catch (err) {

      message.error({ content: "Không tải được danh sách bệnh nhân" }, { duration: 3 });

    }
  };
  const [filterPhong, setFilterPhong] = useState(null);
  const [searchText, setSearchText] = useState("");
  const getDsachBNChoKham = async () => {
  try {
    const res = await getAll("so-luong-cho-kham");

    const data = Array.isArray(res) ? res : [];

    setGetDsachBenhNhanChoKham(data);

    console.log(data);
    console.log("Tổng số bệnh nhân:", data.length);

  } catch (err) {
    message.error("Lỗi kết nối server");
  }
};
  const fetchAllData = useCallback(async () => {
    setLoading(true);
    try {
      const queryParams = filterPhong ? `?phong_id=${filterPhong}` : "";
      const [resKhamTongQuat, resThamMy, resPhong, resChoKham] = await Promise.all([
        getAll("dich-vu/kham-tong-quat"),
        getAll("dich-vu/tham-my"),
        getAll("phong/phong-kham"),
        getAll(`tiep-don/cho-kham${queryParams}`)
      ]);
      setServiceList([...(Array.isArray(resKhamTongQuat) ? resKhamTongQuat : []), ...(Array.isArray(resThamMy) ? resThamMy : [])]);
      setRoomList(Array.isArray(resPhong) ? resPhong : []);
      let data = Array.isArray(resChoKham) ? resChoKham : [];
      if (searchText) {
        data = data.filter(item => item.benh_nhan?.ho_ten?.toLowerCase().includes(searchText.toLowerCase()) || item.benh_nhan?.so_dien_thoai?.includes(searchText));
      }
      setList(data);
    } catch (err) {
      message.error("Lỗi kết nối server");
    } finally {
      setLoading(false);
    }
  }, [filterPhong, searchText]);

useEffect(() => {

    fetchAllData();
    getDsachBNChoKham();
    fetchBenhNhan();

    const channel = window.Echo.channel("tiep-don");

    channel.listen(".tiep-don.created", () => {

        console.log("Realtime tiếp đón");

        fetchAllData();
        getDsachBNChoKham();

    });

    return () => {

        channel.stopListening(".tiep-don.created");
        window.Echo.leaveChannel("tiep-don");

    };

}, [fetchAllData]);

  const onFinish = async (values) => {
    try {
      const payload = {
        name: values.ho_ten,
        phone: values.so_dien_thoai,
        birth: values.ngay_sinh ? dayjs(values.ngay_sinh).format("YYYY-MM-DD") : null,
        gender: values.gioi_tinh,
        location: values.dia_chi,
        services: values.services,
        phong_id: values.phong_id,
        loai_tiep_don: values.loai_tiep_don,
        gio_hen: values.gio_hen ? dayjs(values.gio_hen).format("HH:mm:ss") : null,
      };
      if (isEdit) {
        await update("tiep-don", editingId, payload);
        message.success("Đã cập nhật");
      } else {
        const res = await create("tiep-don", payload);
        if (res?.benh_nhan_da_ton_tai) {
          message.warning("Bệnh nhân đã tồn tại, tạo tiếp đón mới thành công");
        } else {
          message.success("Tiếp đón bệnh nhân thành công");
        }
      }
      setShowModal(false);
      fetchAllData();
    } catch (err) {
      message.error("Lỗi: " + (err.response?.data?.message || err.message));
    }
  };

  const columns = [
    { title: 'STT', dataIndex: 'stt', width: 80, render: (stt) => <Tag color="blue">#{stt}</Tag> },
    { title: 'Bệnh nhân', render: (_, record) => <div><div><strong>{record.benh_nhan?.ho_ten}</strong></div><Text type="secondary">{record.benh_nhan?.so_dien_thoai}</Text></div> },
    { title: 'Giới tính', render: (_, record) => <Tag color={record.benh_nhan?.gioi_tinh === 'Nam' ? 'blue' : 'magenta'}>{record.benh_nhan?.gioi_tinh || '---'}</Tag> },
    { title: 'Phòng khám', render: (_, record) => <Tag color="cyan">{record.phong?.ten_phong || `Phòng ${record.phong_id}`}</Tag> },
    { title: 'Hình thức', render: (_, record) => record.loai_tiep_don === 'dat_lich' ? <Tag color="purple" icon={<ClockCircleOutlined />}>Hẹn: {record.gio_hen?.substring(0,5)}</Tag> : <Tag>Vãng lai</Tag> },
    { title: 'Trạng thái', render: (_, record) => { const colors = { cho_kham: 'orange', dang_kham: 'processing', da_kham: 'success' }; return <Tag color={colors[record.trang_thai]}>{record.trang_thai}</Tag>; } },
    { title: 'Thao tác', render: (_, record) => (
      <Space>
        <Button shape="circle" icon={<EditOutlined />} onClick={() => { setIsEdit(true); setEditingId(record.id); setLoaiTiepDon(record.loai_tiep_don); form.setFieldsValue({ ho_ten: record.benh_nhan?.ho_ten, so_dien_thoai: record.benh_nhan?.so_dien_thoai, ngay_sinh: record.benh_nhan?.ngay_sinh ? dayjs(record.benh_nhan?.ngay_sinh) : null, gioi_tinh: record.benh_nhan?.gioi_tinh, dia_chi: record.benh_nhan?.dia_chi, loai_tiep_don: record.loai_tiep_don, phong_id: record.phong_id, services: record.dich_vu_id ? [record.dich_vu_id] : [], gio_hen: record.gio_hen ? dayjs(record.gio_hen, "HH:mm:ss") : null }); setShowModal(true); }} />
        <Button danger shape="circle" icon={<DeleteOutlined />} onClick={() => Modal.confirm({ title: "Xác nhận xóa?", content: "Không thể hoàn tác", onOk: async () => { await remove("tiep-don", record.id); fetchAllData(); } })} />
      </Space>
    )}
  ];

  return (
    <>
      <Row gutter={16} style={{ marginBottom: 20 }}>
    {getDsachBenhNhanChoKham.map(item => (
      <Col span={6} key={item.phong_id}>
        <Card>
          <h3>{item.phong.ten_phong}</h3>

          <div
            style={{
              fontSize: 28,
              fontWeight: "bold",
              color: "#1677ff"
            }}
          >
            {item.so_luong}
          </div>

          <div>Bệnh nhân chờ khám</div>
        </Card>
      </Col>
    ))}
  </Row>
    <div className="p-6">
      <Space direction="vertical" className="w-full" size="middle">
        <Card>
          <Row justify="space-between" align="middle" className="mb-6">
            <Col><Title level={3}>Tiếp Đón Bệnh Nhân</Title></Col>
            <Col>
              <Button type="primary" size="large" icon={<PlusOutlined />} onClick={() => { setIsEdit(false); form.resetFields(); setShowModal(true); }}>
                Tiếp đón mới
              </Button>
            </Col>
          </Row>

          <Card size="small" className="mb-5 bg-gray-50">
            <Row gutter={16}>
              <Col span={10}><Input prefix={<SearchOutlined />} placeholder="Tìm tên hoặc số điện thoại" allowClear size="large" onChange={(e) => setSearchText(e.target.value)} /></Col>
              <Col span={6}>
                <Select size="large" placeholder="Lọc phòng khám" allowClear className="w-full" onChange={setFilterPhong}>
                  {roomList.map(r => <Option key={r.id} value={r.id}>{r.ten_phong}</Option>)}
                </Select>
              </Col>
              <Col span={4}><Button size="large" onClick={() => { setFilterPhong(null); setSearchText(""); }}>Làm mới</Button></Col>
            </Row>
          </Card>

         <AppTable
            columns={columns}
            data={list}
            loading={loading}
            pageSize={8}
          />
        </Card>
      </Space>

      <Modal title={isEdit ? "Cập nhật tiếp đón" : "Tiếp đón bệnh nhân"} open={showModal} width={750} okText="Lưu" cancelText="Hủy" onOk={() => form.submit()} onCancel={() => setShowModal(false)}>
        <Form form={form} layout="vertical" onFinish={onFinish} initialValues={{ loai_tiep_don: "vang_lai" }}>
          <Row gutter={16}>
            <Col span={12}><Form.Item name="ho_ten" label="Họ tên" rules={[{ required: true }]}><Input prefix={<UserOutlined />} /></Form.Item></Col>
            <Col span={12}><Form.Item name="so_dien_thoai" label="Số điện thoại" rules={[{ required: true }]}><Input prefix={<PhoneOutlined />} /></Form.Item></Col>
          </Row>
          <Row gutter={16}>
            <Col span={8}>
            <Form.Item name="ngay_sinh" label="Ngày sinh"><DatePicker className="w-full"format="DD/MM/YYYY"/></Form.Item></Col>
            <Col span={8}><Form.Item name="gioi_tinh" label="Giới tính"><Select><Option value="Nam">Nam</Option><Option value="Nữ">Nữ</Option></Select></Form.Item></Col>
            <Col span={8}><Form.Item name="dia_chi" label="Tỉnh/Thành phố"><Select showSearch optionFilterProp="children">{tinhThanh.map(t => <Option key={t} value={t}>{t}</Option>)}</Select></Form.Item></Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}><Form.Item name="loai_tiep_don" label="Hình thức"><Select onChange={setLoaiTiepDon}><Option value="vang_lai">Người Bệnh mới</Option><Option value="dat_lich">Bệnh nhân cũ</Option></Select></Form.Item></Col>
            {loaiTiepDon === "dat_lich" && (
            <Col span={12}>

            <Form.Item
                name="benh_nhan_id"
                label="Bệnh nhân cũ"
                rules={[{ required: true }]}
            >

            <Select
              showSearch
              placeholder="Chọn bệnh nhân"

              optionFilterProp="children"

              filterOption={(input, option) => {

                  const bn = benhNhanList.find(
                      x => x.id === option.value
                  );

                  if (!bn) return false;

                  return (
                      bn.id
                          .toString()
                          .includes(input) ||

                      bn.ho_ten
                          ?.toLowerCase()
                          .includes(input.toLowerCase()) ||

                      bn.so_dien_thoai
                          ?.includes(input)
                  );
              }}

              onChange={(id) => {

                  const bn = benhNhanList.find(
                      x => x.id === id
                  );

                  if (!bn) return;

                  form.setFieldsValue({

                      ho_ten: bn.ho_ten,

                      so_dien_thoai: bn.so_dien_thoai,

                      ngay_sinh: dayjs(bn.ngay_sinh),

                      gioi_tinh: bn.gioi_tinh,

                      dia_chi: bn.dia_chi,

                  });

              }}
          >

              {benhNhanList.map(item => (

                  <Option
                      key={item.id}
                      value={item.id}
                  >
                      BN{item.id} - {item.ho_ten} - {item.so_dien_thoai}
                  </Option>

              ))}

          </Select>

            </Form.Item>

            </Col>

            )}
          </Row>
          <Form.Item name="phong_id" label="Phòng khám" rules={[{ required: true }]}><Select>{roomList.map(r => <Option key={r.id} value={r.id}>{r.ten_phong}</Option>)}</Select></Form.Item>
          <Form.Item name="services" label="Dịch vụ khám" rules={[{ required: true }]}><Select mode="multiple">{serviceList.map(s => <Option key={s.id} value={s.id}>{s.ten_dich_vu}</Option>)}</Select></Form.Item>
        </Form>
      </Modal>
    </div>
    </>
  );
}