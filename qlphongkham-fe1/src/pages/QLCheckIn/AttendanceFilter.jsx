import React from "react";

import dayjs from "dayjs";

import {
  Card,
  Row,
  Col,
  DatePicker,
  Select,
} from "antd";

export default function AttendanceFilter({
  data,
  setFilteredData,
}) {

  const handleFilter = (
    field,
    value
  ) => {

    let filtered =
      [...data];

    if (
      field === "ngay"
      && value
    ) {

      filtered =
        filtered.filter(
          (item) =>

            item.ngay === value
        );
    }

    if (
      field ===
      "trang_thai"
      && value
    ) {

      filtered =
        filtered.filter(
          (item) =>

            item.trang_thai
            === value
        );
    }

    setFilteredData(
      filtered
    );
  };

  return (

    <Card className="rounded-4 border-0 shadow-sm">

      <Row gutter={[16, 16]}>

        <Col xs={24} md={6}>

          <label className="fw-semibold mb-2 d-block">

            Ngày

          </label>

          <DatePicker
            size="large"

            className="w-100"

            defaultValue={
              dayjs()
            }

            onChange={(
              date,
              dateString
            ) =>

              handleFilter(
                "ngay",
                dateString
              )
            }
          />
        </Col>

        <Col xs={24} md={6}>

          <label className="fw-semibold mb-2 d-block">

            Trạng thái

          </label>

          <Select
            size="large"

            className="w-100"

            allowClear

            placeholder="Chọn trạng thái"

            options={[
              {
                value:
                  "Co_mat",

                label:
                  "Có mặt",
              },

              {
                value:
                  "Di_muon",

                label:
                  "Đi muộn",
              },

              {
                value:
                  "Vang",

                label:
                  "Vắng",
              },

              {
                value:
                  "Nghi_phep",

                label:
                  "Nghỉ phép",
              },
            ]}

            onChange={(value) =>

              handleFilter(
                "trang_thai",
                value
              )
            }
          />
        </Col>
      </Row>
    </Card>
  );
}