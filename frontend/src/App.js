import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Login from "./pages/Auth/DangNhap";
import Register from "./pages/Auth/DangKy";

import Dashboard from "./pages/TongQuan";

import TiepDon from "./pages/TiepDon";

import ChiTietBenhNhan from "./pages/ChiTietBenhNhan";

import QuanLyNhanSu from "./pages/QuanLyNhanSu/QuanLyNhanSu";

import ChiTietNhanSu from "./pages/QuanLyNhanSu/ChiTietNhanSu";

import ThongTinCaNhan from "./pages/QuanLyThongTinCaNhan/ThongTinCaNhan";

import DoiMatKhau from "./pages/QuanLyThongTinCaNhan/DoiMatKhau";

import DiemDanh from "./pages/DiemDanh/DiemDanh";

import ThongBao from "./pages/ThongBao/ThongBao";

import HomeBenhNhan from "./pages/PageBenhNhan/home";
import XQuangRang from "./pages/ChiDinh/XQuangRang";

import DatLich from "./pages/PageBenhNhan/DatLich";

import Nhantin from "./pages/QuanLyThongTinCaNhan/Nhantin";

import LichSuDatLich from "./pages/PageBenhNhan/LichSuDatLich";
function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* LOGIN */}

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/dang-ky"
          element={<Register />}
        />

        {/* DASHBOARD */}

        <Route
          path="/TongQuan"
          element={<Dashboard />}
        />

        {/* TIẾP ĐÓN */}

        <Route
          path="/tiep-don"
          element={<TiepDon />}
        />

        {/* BỆNH NHÂN */}

        <Route
          path="/benhnhan/:id"
          element={<ChiTietBenhNhan />}
        />

        {/* NHÂN SỰ */}

        <Route
          path="/admin/staff"
          element={<QuanLyNhanSu />}
        />

        <Route
          path="/admin/staff/:id"
          element={<ChiTietNhanSu />}
        />

        {/* CÁ NHÂN */}

        <Route
          path="/thong-tin-ca-nhan"
          element={<ThongTinCaNhan />}
        />

        <Route
          path="/doi-mat-khau"
          element={<DoiMatKhau />}
        />

        {/* ĐIỂM DANH */}

        <Route
          path="/diem-danh"
          element={<DiemDanh />}
        />

        {/* THÔNG BÁO */}

        <Route
          path="/thong-bao"
          element={<ThongBao />}
        />

        {/* 404 */}

        <Route
          path="*"
          element={
            <Navigate to="/" />
          }
        />
      <Route
        path="/home"
        element={<HomeBenhNhan />}
      />     
      <Route
          path="/dat-lich"
          element={<DatLich />}
        />
      <Route
        path="/lich-su-dat-lich"
        element={<LichSuDatLich />}
      />
      <Route
      path = "/chat"
      element={<Nhantin/>}
      />  <Route
        path="/x-quang-rang"
        element={<XQuangRang />}
      />
      </Routes>
    
      {/* <Route
        path="/x-quang-rang"
        element={<XQuangRang />}
      /> */}
     
      {/* WEBSITE BỆNH NHÂN */}

      

    </BrowserRouter>
  );
}

export default App;
