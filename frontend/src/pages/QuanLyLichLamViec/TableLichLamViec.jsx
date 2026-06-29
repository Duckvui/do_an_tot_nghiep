import React from "react";

import {
  Table,
  Tag,
  Space,
  Button,
  Avatar,
  Typography,
  Popconfirm,
} from "antd";

import {
  EditOutlined,
  DeleteOutlined,
} from "@ant-design/icons";

const { Text } = Typography;

export default function TableLichLamViec({
  data = [],
  onEdit,
  onDelete,
}) {

  const columns = [

    // =========================
    // NHÂN VIÊN
    // =========================

    {
      title: "Nhân viên",

      key: "nhanvien",

      render: (_, record) => (

        <Space>

          <Avatar
            src={`https://i.pravatar.cc/150?u=${record.id}`}
            size={45}
          />

          <div>

            <div
              style={{
                fontWeight: 600,
              }}
            >

              {
                record
                ?.tai_khoan
                ?.username
              }

            </div>

            <Text type="secondary">

              {
                record
                ?.tai_khoan
                ?.vai_tro
              }

            </Text>
          </div>
        </Space>
      ),
    },

    // =========================
    // CA LÀM
    // =========================

    {
      title: "Ca làm",

      key: "ca",

      render: (_, record) => (

        <div>

          <div
            style={{
              fontWeight: 600,
              color: "#1677ff",
            }}
          >

            {
              record
              ?.ca_lam_viec
              ?.ten_ca
            }

          </div>

          <Text type="secondary">

            {
              record
              ?.ca_lam_viec
              ?.gio_bat_dau
            }

            {" - "}

            {
              record
              ?.ca_lam_viec
              ?.gio_ket_thuc
            }

          </Text>
        </div>
      ),
    },

    // =========================
    // PHÒNG
    // =========================

    {
      title: "Phòng",

      key: "phong",

      render: (_, record) => (

        <div>

          {
            record
            ?.phong
            ?.ten_phong
          }

        </div>
      ),
    },

    // =========================
    // NGÀY
    // =========================

    {
      title: "Ngày",

      key: "ngay",

      render: (_, record) => (

        <div>

          {record?.ngay_lam}

        </div>
      ),
    },

    // =========================
    // TRẠNG THÁI
    // =========================

    {
      title: "Trạng thái",

      key: "trangThai",

      render: (_, record) => {

        const status =
          record?.trang_thai;

        return (

          <Tag
            color={
              status ===
              "Da_phan_cong"

                ? "green"

                : status ===
                  "Nghi"

                ? "red"

                : "blue"
            }

            style={{
              padding:
                "4px 12px",

              borderRadius: 20,
            }}
          >

            {status ||
              "Đã phân công"}

          </Tag>
        );
      },
    },

    // =========================
    // ACTION
    // =========================

    {
      title: "Thao tác",

      key: "action",

      render: (_, record) => (

        <Space>

          <Button
            type="primary"
            ghost
            icon={<EditOutlined />}
            onClick={() =>
              onEdit?.(record)
            }
          />

          <Popconfirm
            title="Xóa lịch?"
            okText="Xóa"
            cancelText="Hủy"
            onConfirm={() =>
              onDelete?.(record.id)
            }
          >

            <Button
              danger
              icon={
                <DeleteOutlined />
              }
            />

          </Popconfirm>

        </Space>
      ),
    },
  ];

  return (

    <Table
      columns={columns}
      dataSource={data}
      rowKey="id"

      pagination={{
        pageSize: 10,
      }}

      scroll={{
        x: 1200,
      }}
    />
  );
}