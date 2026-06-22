import {
  useEffect,
  useState,
} from "react";

import {
  Typography,
  message,
  Row,
  Col,
  Statistic,
} from "antd";

import {
  DollarOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
} from "@ant-design/icons";

import WalletTable
from "./WalletTable";

import WalletFilter
from "./WalletFilter";

import WalletDetailModal
from "./WalletDetailModal";

import { apiRequest }
from "../../services/api";

const { Title, Text } =
Typography;

export default function WalletManager() {

  const [loading, setLoading] =
  useState(true);

  const [data, setData] =
  useState([]);

  const [selected, setSelected] =
  useState(null);

  const [open, setOpen] =
  useState(false);

  const [filters, setFilters] =
  useState({

    trang_thai: "",

    loai: "",
  });

  // =========================
  // LOAD DATA
  // =========================
  const fetchData = async () => {

    try {

      setLoading(true);

      const res =

      await apiRequest(
        "/admin/vi-tien",
        "GET"
      );

      console.log(
        "API RESPONSE:",
        res
      );

      // FIX CHUẨN
      setData(

        Array.isArray(
          res?.data
        )

        ?

        res.data

        :

        []
      );

    } catch (err) {

      console.log(err);

      message.error(
        "Không tải được dữ liệu"
      );

    } finally {

      setLoading(false);
    }
  };

  // =========================
  // XÁC NHẬN
  // =========================
  const xacNhan =
  async (id) => {

    try {

      const res =

      await apiRequest(

        `/admin/vi-tien/xac-nhan/${id}`,

        "POST"
      );

      message.success(

        res?.message ||

        "Xác nhận thành công"
      );

      fetchData();

    } catch (err) {

      console.log(err);

      message.error(
        "Xác nhận thất bại"
      );
    }
  };

  // =========================
  // XEM CHI TIẾT
  // =========================
  const xemChiTiet =
  (record) => {

    setSelected(record);

    setOpen(true);
  };

  useEffect(() => {

    fetchData();

  }, []);

  // =========================
  // FILTER DATA
  // =========================
  const filteredData =

  Array.isArray(data)

  ?

  data.filter((item) => {

    const matchTrangThai =

    !filters.trang_thai ||

    item.trang_thai ===
    filters.trang_thai;

    const matchLoai =

    !filters.loai ||

    item.loai ===
    filters.loai;

    return (
      matchTrangThai &&
      matchLoai
    );
  })

  :

  [];

  // =========================
  // STATS
  // =========================
  const tongTien =

  Array.isArray(data)

  ?

  data.reduce(

    (sum, item) =>

    sum +
    Number(item.so_tien),

    0
  )

  :

  0;

  const choXacNhan =

  Array.isArray(data)

  ?

  data.filter(

    (item) =>

    item.trang_thai ===
    "cho_xac_nhan"

  ).length

  :

  0;

  const daXacNhan =

  Array.isArray(data)

  ?

  data.filter(

    (item) =>

    item.trang_thai ===
    "da_xac_nhan"

  ).length

  :

  0;

  return (

    <div
      style={{
        padding: 24,
      }}
    >

      {/* HEADER */}
      <div
        style={{
          marginBottom: 24,
        }}
      >

        <Title level={3}>
          Quản lý ví tiền
        </Title>

        <Text type="secondary">
          Theo dõi giao dịch
          nạp/rút tiền
        </Text>

      </div>

      {/* STATS */}
      <Row
        gutter={16}
        style={{
          marginBottom: 20,
        }}
      >

        <Col span={8}>

          <Statistic

            title="Tổng giao dịch"

            value={tongTien}

            suffix="đ"

            precision={0}

            prefix={
              <DollarOutlined />
            }
          />

        </Col>

        <Col span={8}>

          <Statistic

            title="Chờ xác nhận"

            value={choXacNhan}

            prefix={
              <ClockCircleOutlined />
            }
          />

        </Col>

        <Col span={8}>

          <Statistic

            title="Đã xác nhận"

            value={daXacNhan}

            prefix={
              <CheckCircleOutlined />
            }
          />

        </Col>

      </Row>

      {/* FILTER */}
      <WalletFilter

        filters={filters}

        setFilters={setFilters}
      />

      {/* TABLE */}
      <WalletTable

        data={filteredData}

        loading={loading}

        onView={xemChiTiet}

        onConfirm={xacNhan}
      />

      {/* MODAL */}
      <WalletDetailModal

        open={open}

        onClose={() =>
          setOpen(false)
        }

        data={selected}
      />

    </div>
  );
}