import React from "react";

import {
  Card,
  Row,
  Col,
  Select,
} from "antd";

export default function BoLocViTien({

  filters,

  setFilters,
}) {

  return (

    <Card

      bordered={false}

      style={{
        marginBottom: 20,
        borderRadius: 20,
      }}
    >

      <Row gutter={16}>

        <Col span={6}>

          <Select

            value={
              filters.trang_thai
            }

            onChange={(value) =>
              setFilters({

                ...filters,

                trang_thai:
                value,
              })
            }

            style={{
              width: "100%",
            }}

            placeholder="
            Chọn trạng thái"
          >

            <Select.Option value="">
              Tất cả trạng thái
            </Select.Option>

            <Select.Option
              value="cho_xac_nhan"
            >
              Chờ xác nhận
            </Select.Option>

            <Select.Option
              value="thanh_cong"
            >
              Đã xác nhận
            </Select.Option>

            <Select.Option
              value="that_bai"
            >
              Đã hủy
            </Select.Option>

          </Select>

        </Col>

        <Col span={6}>

          <Select

            value={filters.loai}

            onChange={(value) =>
              setFilters({

                ...filters,

                loai: value,
              })
            }

            style={{
              width: "100%",
            }}

            placeholder="
            Chọn loại"
          >

            <Select.Option value="">
              Tất cả loại
            </Select.Option>

            <Select.Option value="nap">
              Nạp tiền
            </Select.Option>

            <Select.Option value="rut">
              Rút tiền
            </Select.Option>
            <Select.Option value="thanh_toan">
                          Thanh toán
            </Select.Option>
            <Select.Option value="hoan_tien">
              Hoàn tiền
            </Select.Option>
          </Select>

        </Col>

      </Row>

    </Card>
  );
}
