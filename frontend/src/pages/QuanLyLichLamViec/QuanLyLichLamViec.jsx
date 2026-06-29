import React, {
  useState,
  useEffect,
} from "react";

import {
  Button,
  Typography,
  Card,
  message,
} from "antd";

import {
  PlusOutlined,
} from "@ant-design/icons";

import {
  getAll,
  remove,
} from "../../services/api";

import BoLocLichLamViec from "./BoLocLichLamViec";
import TableLichLamViec from "./TableLichLamViec";
import ModalLichLamViec from "./ModalLichLamViec";

const { Title, Text } =
  Typography;

export default function QLLichLamViec() {

  // =========================
  // STATE
  // =========================

  const [showModal,
    setShowModal] =
    useState(false);

  const [data,
    setData] =
    useState([]);

  const [loading,
    setLoading] =
    useState(false);

  const [selectedRow,
    setSelectedRow] =
    useState(null);

  // =========================
  // FETCH
  // =========================

  useEffect(() => {

    fetchData();

  }, []);

  const fetchData =
  async () => {

    try {

      setLoading(true);

      const res =
        await getAll(
          "/lich-lam-viec"
        );

      console.log(
        "Lịch làm việc:",
        res
      );

      setData(res);

    } catch (error) {

      console.log(error);

      message.error(
        "Không thể tải dữ liệu"
      );

    } finally {

      setLoading(false);
    }
  };

  // =========================
  // DELETE
  // =========================

  const handleDelete =
  async (id) => {

    try {

      await remove(
        "/lich-lam-viec",
        id
      );

      message.success(
        "Xóa lịch thành công"
      );

      fetchData();

    } catch (error) {

      console.log(error);

      message.error(
        "Xóa thất bại"
      );
    }
  };

  // =========================
  // EDIT
  // =========================

  const handleEdit = (
    record
  ) => {

    setSelectedRow(record);

    setShowModal(true);
  };

  return (

    <div
      className="d-flex"
      style={{
        minHeight: "100vh",
        background: "#f5f7fb",
      }}
    >

      {/* CONTENT */}
      <div className="flex-grow-1">

        {/* BODY */}
        <div className="p-4">

          {/* TOP */}
          <div className="d-flex justify-content-between align-items-start mb-4">

            <div>

              <Title
                level={2}
                className="mb-1"
              >

                Phân công lịch làm việc

              </Title>

              <Text type="secondary">

                Quản lý và phân công
                lịch làm việc
                cho nhân viên

              </Text>
            </div>

            <Button
              type="primary"
              size="large"
              icon={<PlusOutlined />}
              onClick={() => {

                setSelectedRow(
                  null
                );

                setShowModal(true);
              }}
            >

              Phân công lịch

            </Button>
          </div>

          {/* FILTER */}
          <Card
            className="shadow-sm border-0 rounded-4 mb-4"
          >

            <BoLocLichLamViec />

          </Card>

          {/* TABLE */}
          <Card
            className="shadow-sm border-0 rounded-4"
          >

            <TableLichLamViec
              data={data}
              loading={loading}

              onEdit={
                handleEdit
              }

              onDelete={
                handleDelete
              }
            />

          </Card>
        </div>
      </div>

      {/* MODAL */}
      <ModalLichLamViec
        open={showModal}

        selectedRow={
          selectedRow
        }

        onClose={() => {

          setShowModal(false);

          fetchData();
        }}
      />
    </div>
  );
}