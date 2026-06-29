import React, {
  useEffect,
  useState,
} from "react";

import {
  Button,
  message,
} from "antd";

import {
  LoginOutlined,
  LogoutOutlined,
  ReloadOutlined,
} from "@ant-design/icons";
import {
  Modal,
  Form,
  Select,
  DatePicker,
} from "antd";

import { PlusOutlined } from "@ant-design/icons";

import {
  getAll,
  create,
} from "../../services/api";
import ModalDiemDanh from "./ModelDiemDanh";
import ThongKeDiemDanh from "./ThongKeDiemDanh";
import BoLocDiemDanh from "./BoLocDiemDanh";
import TableDiemDanh from "./TableDiemDanh";
import ModelDiemDanh from "./ModelDiemDanh";

export default function Attendance() {

  const [loading,
    setLoading] =
    useState(false);

  const [data,
    setData] =
    useState([]);

  const [filteredData,
    setFilteredData] =
    useState([]);
  const [openCreate,
  setOpenCreate] =
  useState(false);

const [nhanViens,
  setNhanViens] =
  useState([]);
  // =========================
  // FETCH
  // =========================

  useEffect(() => {

    fetchData();
    fetchNhanViens();
  }, []);

  const fetchData =
  async () => {

    try {

      setLoading(true);

      const res =
        await getAll(
          "/diem-danh"
        );

      console.log(
        "Điểm danh:",
        res
      );

      const finalData =

        Array.isArray(res)

          ? res

          : res.data || [];

      setData(finalData);

      setFilteredData(
        finalData
      );

    } catch (error) {

      console.log(error);

      message.error(
        "Không tải được dữ liệu"
      );

    } finally {

      setLoading(false);
    }
  };
const fetchNhanViens = async () => {
  try {

    const res = await getAll("/nhansu");

    setNhanViens(
      Array.isArray(res)
        ? res
        : res.data || []
    );

  } catch (error) {
    console.log(error);
  }
};
  // =========================
  // CHECK IN
  // =========================

  const handleCheckIn =
  async () => {

    try {

      await create(
        "/diem-danh/check-in"
      );

      message.success(
        "Check in thành công"
      );

      fetchData();

    } catch (error) {

      console.log(error);

      message.error(
        "Check in thất bại"
      );
    }
  };

  // =========================
  // CHECK OUT
  // =========================

  const handleCheckOut =
  async () => {

    try {

      await create(
        "/diem-danh/check-out"
      );

      message.success(
        "Check out thành công"
      );

      fetchData();

    } catch (error) {

      console.log(error);

      message.error(
        "Check out thất bại"
      );
    }
  };

  return (

    <div
      style={{
        padding: 24,
        background: "#f5f7fb",
        minHeight: "100vh",
      }}
    >

      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-start mb-4">

        <div>

          <h2
            className="fw-bold mb-1"
          >

            Quản lý điểm danh

          </h2>

          <div
            className="text-secondary"
          >

            Theo dõi check in
            và check out nhân viên

          </div>
        </div>

        <div className="d-flex gap-2">

          <Button
            type="primary"

            size="large"

            icon={
              <LoginOutlined />
            }

            onClick={
              handleCheckIn
            }
          >

            Check In

          </Button>

          <Button
            danger

            size="large"

            icon={
              <LogoutOutlined />
            }

            onClick={
              handleCheckOut
            }
          >

            Check Out

          </Button>

          <Button
            size="large"

            icon={
              <ReloadOutlined />
            }

            onClick={
              fetchData
            }
          >

            Reload

          </Button>
            <Button
                type="primary"
                size="large"
                icon={<PlusOutlined />}
                onClick={() =>
                  setOpenCreate(true)
                }
              >
                Tạo điểm danh
            </Button>
        </div>
      </div>

      {/* STATS */}
      <ThongKeDiemDanh
        data={filteredData}
      />

      {/* FILTER */}
      <div className="mt-4">

        <BoLocDiemDanh
          data={data}
          setFilteredData={
            setFilteredData
          }
        />

      </div>

      {/* TABLE */}
      <div className="mt-4">

        <TableDiemDanh
          data={filteredData}
          loading={loading}
          fetchData={fetchData}
        />

      </div>
      <ModelDiemDanh
        open={openCreate}
        onClose={() =>
          setOpenCreate(false)
        }
        fetchData={fetchData}
        nhanViens={nhanViens}
      />
    </div>
  );
}