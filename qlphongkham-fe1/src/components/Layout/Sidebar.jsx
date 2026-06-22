// Sidebar.jsx

import React from "react";
import "./Sidebar.css";

export function Sidebar({
  setActive,
  active,
  user
}) {

  // =========================
  // MENU
  // =========================

  const allMenus = [

    {
      id: "tiepdon",
      label: "Tiếp đón",
      icon: "bi-person-plus",
      roles: ["admin", "le_tan"]
    },

    {
      id: "benhnhan",
      label: "Bệnh nhân",
      icon: "bi-people",
      roles: [
        "admin",
        "bac_si",
        "le_tan"
      ]
    },

    {
      id: "datlich",
      label: "Đặt lịch khám",
      icon: "bi-calendar-check",
      roles: ["admin", "le_tan"]
    },

    {
      id: "khambenh",
      label: "Khám bệnh",
      icon: "bi-heart-pulse",
      roles: ["admin", "bac_si"]
    },

    {
      id: "chidinh",
      label: "Chỉ định",
      icon: "bi-file-earmark-medical",
      roles: ["admin", "bac_si"]
    },

    {
      id: "thanhtoan",
      label: "Thanh toán",
      icon: "bi-credit-card",
      roles: ["admin", "thu_ngan"]
    },

    {
      id: "qlthuoc",
      label: "Quản lý thuốc",
      icon: "bi-capsule",
      roles: ["admin", "duoc_si", "bac_si"] // Thêm "bac_si" để đồng bộ với route Backend mới gộp
    },

    {
      id: "qlvattu",
      label: "Quản lý vật tư",
      icon: "bi-box-seam",
      roles: ["admin", "duoc_si"]
    },

    {
      id: "qlbacsi",
      label: "Quản lý bác sĩ",
      icon: "bi-person-badge",
      roles: ["admin"]
    },

    {
      id: "qlnhansu",
      label: "Quản lý nhân sự",
      icon: "bi-person-gear",
      roles: ["admin"]
    },

    {
      id: "qltaikhoan",
      label: "Quản lý tài khoản",
      icon: "bi-shield-lock",
      roles: ["admin"]
    },

    {
      id: "qlvitien",
      label: "Quản lý ví tiền",
      icon: "bi-wallet2",
      roles: ["admin"]
    },

    {
      id: "qllichlamviec",
      label: "Quản lý lịch làm việc",
      icon: "bi-calendar-event",
      roles: ["admin"]
    },

    {
      id: "qldiemdanh",
      label: "Quản lý điểm danh",
      icon: "bi-check2-square",
      roles: ["admin", "bac_si", "le_tan", "thu_ngan", "duoc_si"] // ĐÃ SỬA: Tách các role thành các chuỗi riêng biệt
    },
    {
      id :"qldichvu",
      label: "Quản lý dịch vụ",
      icon: "bi-clipboard-data",
      roles: ["admin"]
    },
    {
      id :"thongke",
      label: "Thống kê",
      icon: "bi-bar-chart-line",
      roles: ["admin"]
     } ,

      {
        id:"lichlamviec",
        label:"Lịch làm việc",
        icon: "bi-calendar-event",
        roles: [
          "admin",
          "bac_si",
          "le_tan",
          "thu_ngan",
          "duoc_si"
        ]
      },

// Sidebar.jsx
    {
      id: "qlquy", // Sửa từ "quanlyquy" thành "qlquy"
      label: "Quản lý quỹ",
      icon: "bi-cash-stack",
      roles: ["admin", "thu_ngan"]
    },
    {
      id: "qlthongbao",
      label: "Thông báo",
      icon: "bi-bell",
      roles: ["admin"],
    }


  ];

  // =========================
  // FILTER ROLE
  // =========================

  const menuItems =
    allMenus.filter((item) =>
      item.roles.includes(
        (
          user?.role || ""
        ).toLowerCase()
      )
    );

  return (

    <div className="sidebar">

      {/* =========================
          LOGO
      ========================= */}

      <div className="sidebar-logo">

        <div className="sidebar-logo-icon">

          <i className="bi bi-hospital"></i>

        </div>

        <h5 className="sidebar-title">

          NHA KHOA DV

        </h5>

      </div>

      {/* =========================
          MENU
      ========================= */}

      <div className="sidebar-menu">

        {menuItems.map((item) => {

          const isActive =
            active === item.id;

          return (

            <button
              key={item.id}

              onClick={() =>
                setActive(item.id)
              }

              className={
                isActive
                  ? "sidebar-btn active"
                  : "sidebar-btn"
              }
            >

              <i
                className={`bi ${item.icon} sidebar-icon`}
              ></i>

              {item.label}

            </button>

          );
        })}

      </div>

      {/* =========================
          FOOTER
      ========================= */}

      <div className="sidebar-footer">

        <div className="sidebar-footer-box">

          <i className="bi bi-info-circle me-2"></i>

          Dental Management System

        </div>

      </div>

    </div>
  );
}