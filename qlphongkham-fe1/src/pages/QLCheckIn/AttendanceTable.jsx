import React, {
  useState,
} from "react";

import {
  Table,
  Tag,
  Space,
  Avatar,
  Button,
  message,
  Popconfirm,
} from "antd";

import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  EditOutlined,
  DeleteOutlined,
} from "@ant-design/icons";

import {
  update,
  remove,
} from "../../services/api";

import EditAttendanceModal
from "./CreateAttendanceModal";

export default function AttendanceTable({
  data,
  loading,
  fetchData,
}) {

  const [openEdit,
    setOpenEdit] =
    useState(false);

  const [selectedRecord,
    setSelectedRecord] =
    useState(null);

  // =========================
  // UPDATE STATUS
  // =========================

  const updateStatus =
  async (
    id,
    status
  ) => {

    try {

      await update(
        "/diem-danh/admin",
        id,
        {
          trang_thai:
            status,
        }
      );

      message.success(
        "Cập nhật thành công"
      );

      fetchData();

    } catch (error) {

      console.log(error);

      message.error(
        "Cập nhật thất bại"
      );
    }
  };

  // =========================
  // DELETE
  // =========================

  const handleDelete =
  async (id) => {

    try {

      await remove(
        "/diem-danh",
        id
      );

      message.success(
        "Xóa thành công"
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

  const openEditModal =
  (record) => {

    setSelectedRecord(
      record
    );

    setOpenEdit(true);
  };

  const columns = [

    {
      title: "Nhân viên",

      render: (_, record) => (

        <Space>

          <Avatar
            size={45}
            src={`https://i.pravatar.cc/150?u=${record.id}`}
          />

          <div>

            <div className="fw-bold">

              {
                record
                ?.tai_khoan
                ?.username
              }

            </div>

            <div className="text-secondary">

              {
                record
                ?.tai_khoan
                ?.vai_tro
              }

            </div>

          </div>

        </Space>
      ),
    },

    {
      title: "Ngày",
      dataIndex: "ngay",
    },

    {
      title: "Giờ vào",
      dataIndex: "gio_vao",

      render: (value) =>
        value || "--:--",
    },

    {
      title: "Giờ ra",
      dataIndex: "gio_ra",

      render: (value) =>
        value || "--:--",
    },

    {
      title: "Trạng thái",

      render: (_, record) => {

        if (
          record.trang_thai ===
          "Co_mat"
        ) {

          return (
            <Tag color="green">
              Có mặt
            </Tag>
          );
        }

        if (
          record.trang_thai ===
          "Di_muon"
        ) {

          return (
            <Tag color="orange">
              Đi muộn
            </Tag>
          );
        }

        if (
          record.trang_thai ===
          "Vang"
        ) {

          return (
            <Tag color="red">
              Vắng
            </Tag>
          );
        }

        return (
          <Tag color="blue">
            Nghỉ phép
          </Tag>
        );
      },
    },

    {
      title: "Thao tác",
      width: 420,

      render: (_, record) => (

        <Space wrap>

          <Button
            type="primary"
            icon={
              <CheckCircleOutlined />
            }
            onClick={() =>
              updateStatus(
                record.id,
                "Co_mat"
              )
            }
          >
            Có mặt
          </Button>

          <Button
            danger
            icon={
              <CloseCircleOutlined />
            }
            onClick={() =>
              updateStatus(
                record.id,
                "Vang"
              )
            }
          >
            Vắng
          </Button>

          <Button
            icon={
              <EditOutlined />
            }
            onClick={() =>
              openEditModal(
                record
              )
            }
          >
            Sửa
          </Button>

          <Popconfirm
            title="Xóa điểm danh?"
            okText="Xóa"
            cancelText="Hủy"
            onConfirm={() =>
              handleDelete(
                record.id
              )
            }
          >
            <Button
              danger
              icon={
                <DeleteOutlined />
              }
            >
              Xóa
            </Button>
          </Popconfirm>

        </Space>
      ),
    },
  ];

  return (
    <>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={data}
        loading={loading}
        pagination={{
          pageSize: 8,
        }}
      />

      <EditAttendanceModal
        open={openEdit}
        onClose={() =>
          setOpenEdit(false)
        }
        record={selectedRecord}
        fetchData={fetchData}
      />

    </>
  );
}