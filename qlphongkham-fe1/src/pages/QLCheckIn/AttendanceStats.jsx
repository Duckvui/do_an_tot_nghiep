import React from "react";

import {
  Row,
  Col,
  Card,
  Statistic,
} from "antd";

export default function AttendanceStats({
  data,
}) {

  return (

    <Row gutter={[16, 16]}>

      <Col xs={24} md={6}>

        <Card className="rounded-4 border-0 shadow-sm">

          <Statistic
            title="Có mặt"

            value={
              data.filter(
                (i) =>
                  i.trang_thai ===
                  "Co_mat"
              ).length
            }
          />
        </Card>
      </Col>

      <Col xs={24} md={6}>

        <Card className="rounded-4 border-0 shadow-sm">

          <Statistic
            title="Đi muộn"

            value={
              data.filter(
                (i) =>
                  i.trang_thai ===
                  "Di_muon"
              ).length
            }
          />
        </Card>
      </Col>

      <Col xs={24} md={6}>

        <Card className="rounded-4 border-0 shadow-sm">

          <Statistic
            title="Vắng"

            value={
              data.filter(
                (i) =>
                  i.trang_thai ===
                  "Vang"
              ).length
            }
          />
        </Card>
      </Col>

      <Col xs={24} md={6}>

        <Card className="rounded-4 border-0 shadow-sm">

          <Statistic
            title="Tổng"

            value={data.length}
          />
        </Card>
      </Col>
    </Row>
  );
}