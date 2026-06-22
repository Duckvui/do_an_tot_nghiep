import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getAll } from "../services/api";

export default function ChiTietBenhNhan() {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    loadDetail();
  }, []);

  const loadDetail = async () => {
    try {
      const res = await getAll(`benhnhan/${id}`);
      setData(res);
    } catch (err) {
      console.error(err);
    }
  };

  if (!data) return <p>Loading...</p>;

  return (
    <div className="container mt-4">
      <h3>Chi tiết bệnh nhân</h3>

      <div className="card p-3">
        <p><b>ID:</b> {data.id}</p>
        <p><b>Họ tên:</b> {data.ho_ten}</p>
        <p><b>Ngày sinh:</b> {data.ngay_sinh}</p>
        <p><b>Giới tính:</b> {data.gioi_tinh}</p>
        <p><b>SĐT:</b> {data.so_dien_thoai}</p>
        <p><b>Địa chỉ:</b> {data.dia_chi}</p>

        <p>
          <b>Dịch vụ:</b>{" "}
          {data.dichvus?.map(s => s.ten_dich_vu).join(", ") || "Không có"}
        </p>

        <p>
          <b>Trạng thái khám:</b>{" "}
          {data.khambenh_moi_nhat?.trang_thai || "Chưa khám"}
        </p>
      </div>
    </div>
  );
}