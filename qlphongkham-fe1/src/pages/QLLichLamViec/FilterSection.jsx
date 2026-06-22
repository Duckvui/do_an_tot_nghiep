import React, {
  useEffect,
  useState,
} from "react";

import {
  Row,
  Col,
  Button,
  DatePicker,
  Select,
  Space,
} from "antd";

import {
  SearchOutlined,
  ReloadOutlined,
} from "@ant-design/icons";

import {
  getAll,
} from "../../services/api";

export default function FilterSection({
  onFilter,
}) {

  // =========================
  // STATE
  // =========================

  const [nhanVienList,
    setNhanVienList] =
    useState([]);

  const [phongList,
    setPhongList] =
    useState([]);

  const [caLamList,
    setCaLamList] =
    useState([]);

  const [filters,
    setFilters] =
    useState({

      ngay: null,

      ca_lam_viec_id: null,

      phong_id: null,

      tai_khoan_id: null,
    });

  // =========================
  // FETCH
  // =========================

  useEffect(() => {

    fetchData();

  }, []);

  const fetchData =
  async () => {

    try {

      // =========================
      // NHÂN VIÊN
      // =========================

      const nhanVienRes =
        await getAll(
          "/taikhoan"
        );

      console.log(
        "Nhân viên:",
        nhanVienRes
      );

      setNhanVienList(

        Array.isArray(
          nhanVienRes
        )

          ? nhanVienRes

          : nhanVienRes.data || []
      );

      // =========================
      // PHÒNG
      // =========================

      const phongRes =
        await getAll(
          "/phong-kham"
        );

      console.log(
        "Phòng:",
        phongRes
      );

      setPhongList(

        Array.isArray(
          phongRes
        )

          ? phongRes

          : phongRes.data || []
      );

      // =========================
      // CA LÀM
      // =========================

      const caRes =
        await getAll(
          "/ca-lam-viec"
        );

      console.log(
        "Ca:",
        caRes
      );

      setCaLamList(

        Array.isArray(
          caRes
        )

          ? caRes

          : caRes.data || []
      );

    } catch (error) {

      console.log(error);
    }
  };

  // =========================
  // CHANGE
  // =========================

  const handleChange = (
    field,
    value
  ) => {

    setFilters(
      (prev) => ({

        ...prev,

        [field]: value,
      })
    );
  };

  // =========================
  // RESET
  // =========================

  const handleReset = () => {

    const resetData = {

      ngay: null,

      ca_lam_viec_id: null,

      phong_id: null,

      tai_khoan_id: null,
    };

    setFilters(resetData);

    onFilter?.(resetData);
  };

  // =========================
  // SEARCH
  // =========================

  const handleSearch = () => {

    onFilter?.(filters);
  };

  return (

    <div>

      <Row gutter={[16, 16]}>

        {/* NGÀY */}
        <Col xs={24} md={6}>

          <label
            className="mb-2 d-block fw-semibold"
          >

            Ngày

          </label>

          <DatePicker
            className="w-100"
            size="large"

            onChange={(
              date,
              dateString
            ) =>

              handleChange(
                "ngay",
                dateString
              )
            }
          />
        </Col>

        {/* CA LÀM */}
        <Col xs={24} md={6}>

          <label
            className="mb-2 d-block fw-semibold"
          >

            Ca làm

          </label>

          <Select
            size="large"
            className="w-100"

            placeholder="Chọn ca làm"

            value={
              filters
              .ca_lam_viec_id
            }

            onChange={(value) =>
              handleChange(
                "ca_lam_viec_id",
                value
              )
            }

            options={
              caLamList.map(
                (item) => ({

                  value:
                    item.id,

                  label:
                    item.ten_ca,
                })
              )
            }

            allowClear
          />
        </Col>

        {/* PHÒNG */}
        <Col xs={24} md={6}>

          <label
            className="mb-2 d-block fw-semibold"
          >

            Phòng

          </label>

          <Select
            size="large"
            className="w-100"

            placeholder="Chọn phòng"

            value={
              filters.phong_id
            }

            onChange={(value) =>
              handleChange(
                "phong_id",
                value
              )
            }

            options={
              phongList.map(
                (item) => ({

                  value:
                    item.id,

                  label:
                    item.ten_phong,
                })
              )
            }

            allowClear
          />
        </Col>

        {/* NHÂN VIÊN */}
        <Col xs={24} md={6}>

          <label
            className="mb-2 d-block fw-semibold"
          >

            Nhân viên

          </label>

          <Select
            size="large"
            className="w-100"

            placeholder="Chọn nhân viên"

            value={
              filters
              .tai_khoan_id
            }

            onChange={(value) =>
              handleChange(
                "tai_khoan_id",
                value
              )
            }

            options={
              nhanVienList.map(
                (item) => ({

                  value:
                    item.id,

                  label:
                    item.username,
                })
              )
            }

            allowClear
          />
        </Col>
      </Row>

      {/* BUTTON */}
      <div className="d-flex justify-content-end mt-4">

        <Space>

          <Button
            size="large"
            icon={
              <ReloadOutlined />
            }

            onClick={
              handleReset
            }
          >

            Làm mới

          </Button>

          <Button
            type="primary"
            size="large"

            icon={
              <SearchOutlined />
            }

            onClick={
              handleSearch
            }
          >

            Tìm kiếm

          </Button>

        </Space>
      </div>
    </div>
  );
}