import React from "react";

import {
  Table,
  Button,
  Tag,
  Space,
  Card,
  Typography,
} from "antd";

import {
  EyeOutlined,
  CheckCircleOutlined,
  WalletOutlined,
  CloseCircleOutlined,
} from "@ant-design/icons";

const { Text } =
Typography;

export default function WalletTable({

  data,

  loading,

  onView,

  onConfirm,

  onCancel,
}) {

  const columns = [

    {
      title: "Giao dịch",

      render: (_, record) => (

        <Space>

          <div

            style={{

              width: 50,

              height: 50,

              borderRadius: 14,

              background:
              "#e6f4ff",

              display: "flex",

              alignItems:
              "center",

              justifyContent:
              "center",
            }}
          >

            <WalletOutlined
              style={{
                color:
                "#1677ff",

                fontSize: 22,
              }}
            />

          </div>

          <div>

            <div
              style={{
                fontWeight:
                600,
              }}
            >

              {
                record.ma_giao_dich
              }

            </div>

            <Text type="secondary">
              {
                record.created_at
              }
            </Text>

          </div>

        </Space>
      ),
    },

    {
      title: "Số tiền",

      render: (_, record) => (

        <span
          style={{
            fontWeight:
            700,

            color:
            "#1677ff",
          }}
        >

          {

            Number(
              record.so_tien
            ).toLocaleString()

          }đ

        </span>
      ),
    },

    {
      title: "Loại",

      render: (_, record) => (

        <Tag color="blue">
          {record.loai}
        </Tag>
      ),
    },

    {
      title: "Trạng thái",

      render: (_, record) => (

        <Tag

          color={

            record.trang_thai ===
            "cho_xac_nhan"

            ?

            "orange"

            :

            record.trang_thai ===
            "that_bai"

            ?

            "red"

            :

            "green"
          }
        >

          {
            record.trang_thai
          }

        </Tag>
      ),
    },

    {
      title: "Hành động",

      render: (_, record) => (

        <Space>

          <Button

            icon={
              <EyeOutlined />
            }

            onClick={() =>
              onView(record)
            }
          >
            Chi tiết
          </Button>

          {

            record.trang_thai ===
            "cho_xac_nhan"

            &&

            <Button

              type="primary"

              icon={
                <CheckCircleOutlined />
              }

              onClick={() =>
                onConfirm(
                  record.id
                )
              }
            >
              Xác nhận
            </Button>
          }

          {

            record.trang_thai ===
            "cho_xac_nhan"

            &&

            <Button

              danger

              icon={
                <CloseCircleOutlined />
              }

              onClick={() =>
                onCancel(
                  record.id
                )
              }
            >
              Hủy
            </Button>
          }

        </Space>
      ),
    },
  ];

  return (

    <Card
      bordered={false}
      style={{
        borderRadius: 20,
      }}
    >

      <Table

        rowKey="id"

        columns={columns}

        dataSource={data}

        loading={loading}

        pagination={{
          pageSize: 8,
        }}
      />

    </Card>
  );
}
