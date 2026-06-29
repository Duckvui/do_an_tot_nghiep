import React from "react";

import {
  Table,
  Button,
  Tag,
  Space,
  Popconfirm,
  Tooltip
} from "antd";

import {

  EditOutlined,

  StopOutlined,

  ReloadOutlined,

  CheckCircleOutlined,

  CloseCircleOutlined

} from "@ant-design/icons";

const TableVatTu = ({

  dataSource,

  loading,

  onEdit,

  onDisable,

  onRestore

}) => {

  // ======================================================
  // SORT MỚI NHẤT
  // ======================================================

  const sortedData =

    [...dataSource].sort(

      (a, b) =>

      new Date(b.created_at)

      -

      new Date(a.created_at)
    );

  const columns = [

    // ======================================================
    // TÊN VẬT TƯ
    // ======================================================

    {

      title: "Tên Vật Tư",

      dataIndex: "ten_vat_tu",

      key: "ten_vat_tu",

      render: (text) => (

        <div
          className="
            font-semibold
            text-slate-700
          "
        >

          {text}

        </div>
      )
    },

    // ======================================================
    // ĐƠN VỊ
    // ======================================================

    {

      title: "Đơn Vị",

      dataIndex: "don_vi_tinh",

      key: "don_vi_tinh",

      render: (text) => (

        <span
          className="
            px-3
            py-1
            rounded-full
            bg-slate-100
            text-slate-600
            text-xs
            font-medium
          "
        >

          {text}

        </span>
      )
    },

    // ======================================================
    // GIÁ
    // ======================================================

    {

      title: "Giá Vốn Nhập",

      dataIndex: "gia_von_nhap",

      key: "gia_von_nhap",

      render: (val) => (

        <span
          className="
            font-semibold
            text-emerald-600
          "
        >

          {

            new Intl.NumberFormat(
              "vi-VN"
            ).format(val)

          }đ

        </span>
      )
    },

    // ======================================================
    // TỒN KHO
    // ======================================================

    {

      title: "Số Lượng Tồn",

      dataIndex: "so_luong_ton",

      key: "so_luong_ton",

      render: (ton) => (

        <Tag

          color={

            ton < 10

              ? "red"

              : ton < 30

              ? "orange"

              : "green"
          }

          className="
            px-3
            py-1
            rounded-full
            text-sm
            font-semibold
          "
        >

          {ton}

        </Tag>
      )
    },

    // ======================================================
    // TRẠNG THÁI
    // ======================================================

    {

      title: "Trạng Thái",

      dataIndex: "trang_thai",

      key: "trang_thai",

      render: (status) => (

        status == 1

        ? (

          <Tag

            icon={
              <CheckCircleOutlined />
            }

            color="success"

            className="
              px-3
              py-1
              rounded-full
              font-medium
            "
          >

            Đang sử dụng

          </Tag>

        )

        : (

          <Tag

            icon={
              <CloseCircleOutlined />
            }

            color="default"

            className="
              px-3
              py-1
              rounded-full
              font-medium
            "
          >

            Ngừng sử dụng

          </Tag>
        )
      )
    },

    // ======================================================
    // THAO TÁC
    // ======================================================

    {

      title: "Thao Tác",

      key: "action",

      render: (_, record) => (

        <Space size="middle">

          {/* =========================
              EDIT
          ========================= */}

          <Tooltip title="Chỉnh sửa">

            <Button

              type="primary"

              shape="circle"

              icon={
                <EditOutlined />
              }

              onClick={() =>
                onEdit(record)
              }

              className="
                !bg-indigo-500
                hover:!bg-indigo-600
                !border-none
                shadow-md
              "
            />

          </Tooltip>

          {/* =========================
              ACTIVE
          ========================= */}

          {

            record.trang_thai == 1

            ? (

              <Popconfirm

                title="Ngừng sử dụng vật tư?"

                description="Vật tư sẽ bị ẩn."

                okText="Đồng ý"

                cancelText="Hủy"

                onConfirm={() =>
                  onDisable(record.id)
                }
              >

                <Tooltip title="Ngừng sử dụng">

                  <Button

                    danger

                    shape="circle"

                    icon={
                      <StopOutlined />
                    }

                    className="
                      shadow-md
                    "
                  />

                </Tooltip>

              </Popconfirm>

            )

            : (

              <Tooltip title="Khôi phục">

                <Button

                  type="primary"

                  shape="circle"

                  icon={
                    <ReloadOutlined />
                  }

                  onClick={() =>
                    onRestore(record.id)
                  }

                  className="
                    !bg-emerald-500
                    hover:!bg-emerald-600
                    !border-none
                    shadow-md
                  "
                />

              </Tooltip>
            )
          }

        </Space>
      )
    },
  ];

  return (

    <div
      className="
        bg-white
        rounded-3xl
        shadow-sm
        border
        border-slate-100
        p-2
      "
    >

      <Table

        columns={columns}

        dataSource={sortedData}

        loading={loading}

        rowKey="id"

        pagination={{

          pageSize: 6
        }}

        className="
          rounded-2xl
          overflow-hidden
        "
      />

    </div>
  );
};

export default TableVatTu;