import {
  Card,
  Row,
  Col,
  Tag,
  Button,
  Empty,
  Spin,
  Modal,
  Descriptions,
  Popconfirm,
  message
} from "antd";

import {
  CalendarOutlined,
  ClockCircleOutlined,
  UserOutlined,
  MedicineBoxOutlined
} from "@ant-design/icons";

import { useEffect, useState } from "react";
import { getAll, update } from "../../services/api";
import { Header } from "antd/es/layout/layout";
import Navbar from "../../components/Layout/NavbarBenhNhan";
import Footer from "../../components/Layout/FooterBenhNhan";
export default function LichSuDatLich() {

  const [loading, setLoading] = useState(true);

  const [data, setData] = useState([]);

  const [doctors, setDoctors] = useState([]);

  const [services, setServices] = useState([]);

  const [selected, setSelected] = useState(null);

  const [openDetail, setOpenDetail] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {

    try {

      const [
        lichSu,
        bacSi,
        dichVu
      ] = await Promise.all([
        getAll("lich-su-kham"),
        getAll("public/bac-si"),
        getAll("dich-vu/kham-tong-quat")
      ]);

      const list = Array.isArray(lichSu)
        ? lichSu
        : lichSu?.data || [];

      setData(list);

      setDoctors(
        Array.isArray(bacSi)
          ? bacSi
          : bacSi?.data || []
      );

      setServices(
        Array.isArray(dichVu)
          ? dichVu
          : dichVu?.data || []
      );

    } catch (e) {

      console.log(e);

      message.error(
        "Không tải được dữ liệu"
      );

    } finally {

      setLoading(false);
    }
  };

  const getDoctorName = (id) => {

    const doctor = doctors.find(
      (x) => Number(x.id) === Number(id)
    );

    return (
      doctor?.hoTen ||
      doctor?.ho_ten ||
      "Chưa phân công"
    );
  };

  const getServiceName = (id) => {

    const service = services.find(
      (x) => Number(x.id) === Number(id)
    );

    return (
      service?.tenDichVu ||
      service?.ten_dich_vu ||
      "Chưa có dịch vụ"
    );
  };

  const xemChiTiet = (item) => {

    setSelected(item);

    setOpenDetail(true);
  };

  const huyLich = async (id) => {

  try {

    await update(
      "dat-lich/huy",
      id,
      {}
    );

    message.success(
      "Hủy lịch thành công"
    );

    loadData();

  } catch (e) {

    console.log(e);

    message.error(
      e.message ||
      "Không thể hủy lịch"
    );
  }
};

  const renderStatus = (status) => {

    switch (status) {

      case "cho_xac_nhan":
        return (
          <Tag color="processing">
            Chờ xác nhận
          </Tag>
        );

      case "da_den":
        return (
          <Tag color="success">
            Đã đến
          </Tag>
        );

      case "da_kham":
        return (
          <Tag color="success">
            Đã khám
          </Tag>
        );

      case "da_huy":
        return (
          <Tag color="error">
            Đã hủy
          </Tag>
        );

      default:
        return (
          <Tag>
            {status}
          </Tag>
        );
    }
  };

  if (loading) {

    return (
      <div className="h-[500px] flex items-center justify-center">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <>
    <Navbar/>
    <div className="bg-slate-50 min-h-screen">

      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-8">

          <h1 className="text-4xl font-bold">
            Lịch sử đặt lịch
          </h1>

          <p className="text-slate-500 mt-2">
            Theo dõi các lịch hẹn của bạn
          </p>

        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">

        {data.length === 0 ? (

          <Card>
            <Empty description="Bạn chưa có lịch hẹn nào" />
          </Card>

        ) : (

          <Row gutter={[24, 24]}>

            {data.map((item) => (

              <Col
                xs={24}
                md={12}
                lg={8}
                key={item.id}
              >

                <Card hoverable>

                  <div className="flex justify-between items-center mb-5">

                    <h3 className="font-bold text-lg">
                      Mã #{item.id}
                    </h3>

                    {renderStatus(
                      item.tinh_trang
                    )}

                  </div>

                  <div className="space-y-3">

                    <div className="flex gap-3">

                      <MedicineBoxOutlined />

                      <span>
                        {getServiceName(
                          item.dich_vu_id
                        )}
                      </span>

                    </div>

                    <div className="flex gap-3">

                      <UserOutlined />

                      <span>
                        BS.{" "}
                        {getDoctorName(
                          item.bac_si_id
                        )}
                      </span>

                    </div>

                    <div className="flex gap-3">

                      <CalendarOutlined />

                      <span>
                        {item.ngay_hen}
                      </span>

                    </div>

                    <div className="flex gap-3">

                      <ClockCircleOutlined />

                      <span>
                        {item.gio_hen}
                      </span>

                    </div>

                  </div>

                  {item.ghi_chu && (

                    <div className="mt-4 p-3 bg-slate-50 rounded">

                      <div className="text-slate-500 text-sm">
                        Ghi chú
                      </div>

                      <div>
                        {item.ghi_chu}
                      </div>

                    </div>

                  )}

                  <div className="mt-5 flex gap-2">

                    <Button
                      block
                      onClick={() =>
                        xemChiTiet(item)
                      }
                    >
                      Chi tiết
                    </Button>

                    {item.tinh_trang ===
                      "cho_xac_nhan" && (

                      <Popconfirm
                        title="Bạn có chắc muốn hủy lịch?"
                        okText="Hủy"
                        cancelText="Không"
                        onConfirm={() =>
                          huyLich(item.id)
                        }
                      >
                        <Button
                          danger
                          block
                        >
                          Hủy lịch
                        </Button>
                      </Popconfirm>

                    )}

                  </div>

                </Card>

              </Col>

            ))}

          </Row>

        )}

      </div>

      <Modal
        open={openDetail}
        footer={null}
        onCancel={() =>
          setOpenDetail(false)
        }
        title="Chi tiết lịch hẹn"
      >

        {selected && (

          <Descriptions
            bordered
            column={1}
          >

            <Descriptions.Item label="Mã lịch">
              #{selected.id}
            </Descriptions.Item>

            <Descriptions.Item label="Bác sĩ">
              {getDoctorName(
                selected.bac_si_id
              )}
            </Descriptions.Item>

            <Descriptions.Item label="Dịch vụ">
              {getServiceName(
                selected.dich_vu_id
              )}
            </Descriptions.Item>

            <Descriptions.Item label="Ngày khám">
              {selected.ngay_hen}
            </Descriptions.Item>

            <Descriptions.Item label="Giờ khám">
              {selected.gio_hen}
            </Descriptions.Item>

            <Descriptions.Item label="Trạng thái">
              {selected.tinh_trang}
            </Descriptions.Item>

            <Descriptions.Item label="Ghi chú">
              {selected.ghi_chu || "Không có"}
            </Descriptions.Item>

          </Descriptions>

        )}

      </Modal>

    </div>
    <Footer/>
    </>
  );
}