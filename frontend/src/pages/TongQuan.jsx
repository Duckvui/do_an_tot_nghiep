
import {
  useState,
  useEffect
} from "react";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

import { Sidebar }
from "../components/Layout/Sidebar";

import { Navbar }
from "../components/Layout/Navbar";

import { ModalAdd }
from "../components/ModalAdd";

import TiepDon from "./TiepDon";

import QuanLyTaiKhoan
from "./QuanLyTaiKhoan";

import KhamBenh
from "./QLKhamBenh/KhamBenh";

import ChiDinh
from "./ChiDinh/ChiDinh";

import ThanhToan
from "./ThanhToan/PaymentManagement";

import QLThuoc
from "./QLThuoc/QuanLyThuoc";

import QLVatTu
from "./QuanLyVatTu/QuanLyVatTu";

import QLBsi
from "./QuanLyBacSi/QuanLyBacSi";

import QLNhanSu
from "./QuanLyNhanSu/QuanLyNhanSu";

import DatLich
from "./DatLich/DatLich";

import QuanLyViTien
from "./QuanLyViTien/QuanLyViTien";

import BenhNhan
from "./QuanLyBenhNhan/BenhNhan";

import QuanLyLichLamViec
from "./QuanLyLichLamViec/QuanLyLichLamViec";

import QLDiemDanh
from "./DiemDanh/QuanLyDiemDanh";

import QLDichVu
from "./QuanLyDichVu/QuanLyDichVu";

import ThongKe
from "./ThongKe/ThongKe";

import LichLamViec
from "./LichLamViec";

import QuanLyQuy
from "./QuanLyQuy/QuanLyQuy";

import QuanlyThongBao
from "./ThongBao/index";

export default function Dashboard() {

  // =========================
  // USER
  // =========================

  const storedUser = JSON.parse(

    localStorage.getItem("user")

    || "{}"
  );

  const user = {

    name:

      storedUser.username

      || "Admin",

    role:

      (
        storedUser.role

        || storedUser.vai_tro

        || ""
      ).toLowerCase(),

    initials:

      storedUser.username

        ? storedUser.username
            .charAt(0)
            .toUpperCase()

        : "?"
  };

  // =========================
  // DEFAULT PAGE
  // =========================

  const defaultPage = {

    admin:
      "tiepdon",

    le_tan:
      "tiepdon",

    bac_si:
      "khambenh",

    duoc_si:
      "qlthuoc",

    thu_ngan:
      "thanhtoan",

    benh_nhan:
      "benhnhan"
  };

  // =========================
  // ACTIVE PAGE
  // =========================

  const [active, setActive] =
    useState(() => {

      // =========================
      // PAGE ĐÃ LƯU
      // =========================

      const savedPage =
        localStorage.getItem(
          "activePage"
        );

      // =========================
      // NẾU CÓ PAGE CŨ
      // =========================

      if (savedPage) {

        return savedPage;
      }

      // =========================
      // PAGE THEO ROLE
      // =========================

      return (

        defaultPage[
          user.role
        ]

        ||

        "tiepdon"
      );
    });

  // =========================
  // SAVE ACTIVE PAGE
  // =========================

  useEffect(() => {

    localStorage.setItem(

      "activePage",

      active
    );

  }, [active]);

  // =========================
  // OTHER STATE
  // =========================

  const [showModal, setShowModal] =
    useState(false);

  const [showMenu, setShowMenu] =
    useState(false);

  // =========================
  // LOGOUT
  // =========================

  const handleLogout = () => {

    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "user"
    );

    // =========================
    // XÓA ACTIVE PAGE
    // =========================

    localStorage.removeItem(
      "activePage"
    );

    window.location.href =
      "/login";
  };

  return (

    <div
      className="d-flex admin-layout"
      style={{
        minHeight: "100vh",
        background: "#f8fafc"
      }}
    >

      {/* =========================
          SIDEBAR
      ========================= */}

      <Sidebar
        setActive={setActive}
        active={active}
        user={user}
      />

      {/* =========================
          CONTENT
      ========================= */}

      <div className="flex-grow-1 d-flex flex-column">

        {/* =========================
            NAVBAR
        ========================= */}

        <div className="bg-white shadow-sm px-4 py-2">

          <Navbar
            user={user}

            showMenu={showMenu}

            setShowMenu={setShowMenu}

            handleLogout={handleLogout}

            setActive={setActive}
          />

        </div>

        {/* =========================
            PAGE CONTENT
        ========================= */}

        <div className="container-fluid p-4">

          <div
            className="
              bg-white
              rounded-4
              shadow-sm
              p-4
            "
            style={{
              minHeight: "80vh"
            }}
          >

            {/* =========================
                BỆNH NHÂN
            ========================= */}

            {
              active === "benhnhan"
              && <BenhNhan />
            }

            {/* =========================
                TIẾP ĐÓN
            ========================= */}

            {
              active === "tiepdon"
              && <TiepDon />
            }

            {/* =========================
                TÀI KHOẢN
            ========================= */}

            {
              active === "qltaikhoan"
              && <QuanLyTaiKhoan />
            }

            {/* =========================
                KHÁM BỆNH
            ========================= */}

            {
              active === "khambenh"
              && <KhamBenh />
            }

            {/* =========================
                CHỈ ĐỊNH
            ========================= */}

            {
              active === "chidinh"
              && <ChiDinh />
            }

            {/* =========================
                THANH TOÁN
            ========================= */}

            {
              active === "thanhtoan"
              && <ThanhToan />
            }

            {/* =========================
                BÁC SĨ
            ========================= */}

            {
              active === "qlbacsi"
              && <QLBsi />
            }

            {/* =========================
                THUỐC
            ========================= */}

            {
              active === "qlthuoc"
              && <QLThuoc />
            }

            {/* =========================
                VẬT TƯ
            ========================= */}

            {
              active === "qlvattu"
              && <QLVatTu />
            }

            {/* =========================
                NHÂN SỰ
            ========================= */}

            {
              active === "qlnhansu"
              && <QLNhanSu />
            }

            {/* =========================
                ĐẶT LỊCH
            ========================= */}

            {
              active === "datlich"
              && <DatLich />
            }

            {/* =========================
                VÍ TIỀN
            ========================= */}

            {
              active === "qlvitien"
              && <QuanLyViTien />
            }

            {/* =========================
                LỊCH LÀM VIỆC
            ========================= */}

            {
              active === "qllichlamviec"
              && <QuanLyLichLamViec />
            }

            {/* =========================
                ĐIỂM DANH
            ========================= */}

            {
              active === "qldiemdanh"
              && <QLDiemDanh />
            }

            {/* =========================
                DỊCH VỤ
            ========================= */}

            {
              active === "qldichvu"
              && <QLDichVu />
            }

            {/* =========================
                THỐNG KÊ
            ========================= */}

            {
              active === "thongke"
              && <ThongKe />
            }

            {/* =========================
                LỊCH
            ========================= */}

            {
              active === "lichlamviec"
              && <LichLamViec />
            }

            {/* =========================
                QUỸ
            ========================= */}

            {
              active === "qlquy"
              && <QuanLyQuy />
            }

            {/* =========================
                THÔNG BÁO
            ========================= */}

            {
              active === "qlthongbao"
              && <QuanlyThongBao />
            }

          </div>

        </div>

      </div>

      {/* =========================
          MODAL
      ========================= */}

      <ModalAdd
        showModal={showModal}
        setShowModal={setShowModal}
      />

    </div>
  );
}
