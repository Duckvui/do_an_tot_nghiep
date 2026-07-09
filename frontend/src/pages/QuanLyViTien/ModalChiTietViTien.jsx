
import React from "react";

import {
  Modal,
  Descriptions,
  Tag,
} from "antd";

export default function ModalChiTietViTien({

  open,

  onClose,

  data,
}) {

  if (!data) {
    return null;
  }

  return (

    <Modal

      open={open}

      onCancel={onClose}

      footer={null}

      width={700}

      title="Chi tiết giao dịch"
    >

      <Descriptions
        bordered
        column={1}
      >

        <Descriptions.Item
          label="Mã giao dịch"
        >
          {data.ma_giao_dich}
        </Descriptions.Item>

        <Descriptions.Item
          label="Số tiền"
        >
          {

            Number(
              data.so_tien
            ).toLocaleString()

          }đ
        </Descriptions.Item>

        <Descriptions.Item
          label="Loại"
        >
          <Tag color="blue">
            {data.loai}
          </Tag>
        </Descriptions.Item>

        <Descriptions.Item
          label="Trạng thái"
        >
          <Tag

            color={

              data.trang_thai ===
              "cho_xac_nhan"

              ?

              "orange"

              :

              data.trang_thai ===
              "that_bai"

              ?

              "red"

              :

              "green"
            }
          >

            {
              data.trang_thai
            }

          </Tag>
        </Descriptions.Item>

        <Descriptions.Item
          label="Nội dung"
        >
          {data.noi_dung}
        </Descriptions.Item>

        <Descriptions.Item
          label="Ngày tạo"
        >
          {data.created_at}
        </Descriptions.Item>

      </Descriptions>

    </Modal>
  );
}
