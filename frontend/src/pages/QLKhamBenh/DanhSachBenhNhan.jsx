import React from "react";

const STATUS_FILTERS = [
  {
    value: "all",
    label: "Tất cả",
    activeClass: "bg-blue-600 text-white",
    inactiveClass: "bg-slate-100 text-slate-700",
  },
  {
    value: "waiting",
    label: "Chưa khám",
    activeClass: "bg-yellow-500 text-white",
    inactiveClass: "bg-yellow-100 text-yellow-700",
  },
  {
    value: "done",
    label: "Hoàn thành",
    activeClass: "bg-green-600 text-white",
    inactiveClass: "bg-green-100 text-green-700",
  },
];

function StatusBadge({ status }) {
  if (status === "hoan_thanh") {
    return (
      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
        Hoàn thành
      </span>
    );
  }

  if (status === "cho_phau_thuat") {
    return (
      <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-700">
        Chờ phẫu thuật
      </span>
    );
  }

  if (status === "da_thanh_toan") {
    return (
      <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
        Đã thanh toán
      </span>
    );
  }

  return (
    <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-700">
      Chờ khám
    </span>
  );
}

export default function  DanhSachBenhNhan ({
  loading,
  patients,
  rooms,
  selectedRoomId,
  statusFilter,
  onRoomChange,
  onStatusChange,
  onRefresh,
  onSelectPatient,
}) {
  return (
    <div className="min-h-screen bg-slate-100 p-4">
      <header className="mb-4 rounded-2xl bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Tiếp nhận khám bệnh
            </h1>

            <p className="mt-1 text-sm text-slate-400">
              Quản lý bệnh nhân nha khoa
            </p>
          </div>

          <div className="flex gap-2">
            <select
              value={selectedRoomId}
              onChange={(event) => onRoomChange(event.target.value)}
              className="h-10 rounded-xl border border-slate-200 bg-white px-4 text-sm"
            >
              {rooms.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.ten_phong}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={onRefresh}
              disabled={loading}
              className="h-10 rounded-xl bg-slate-200 px-4 text-sm font-semibold hover:bg-slate-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Đang tải..." : "Làm mới"}
            </button>
          </div>
        </div>
      </header>

      <section className="mb-4 rounded-2xl bg-white p-4 shadow-sm">
        <div className="flex flex-wrap gap-2">
          {STATUS_FILTERS.map((filter) => {
            const isActive = statusFilter === filter.value;

            return (
              <button
                key={filter.value}
                type="button"
                onClick={() => onStatusChange(filter.value)}
                className={`
                  rounded-xl px-4 py-2 text-sm font-semibold
                  ${
                    isActive
                      ? filter.activeClass
                      : filter.inactiveClass
                  }
                `}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px]">
            <thead className="bg-slate-50">
              <tr>
                <th className="p-4 text-left text-sm font-bold text-slate-700">
                  Bệnh nhân
                </th>

                <th className="p-4 text-left text-sm font-bold text-slate-700">
                  Giờ khám
                </th>

                <th className="p-4 text-left text-sm font-bold text-slate-700">
                  Dịch vụ
                </th>

                <th className="p-4 text-left text-sm font-bold text-slate-700">
                  Trạng thái
                </th>

                <th className="p-4 text-center text-sm font-bold text-slate-700">
                  Thao tác
                </th>
              </tr>
            </thead>

            <tbody>
              {!loading && patients.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="p-10 text-center text-sm text-slate-400"
                  >
                    Không có bệnh nhân phù hợp
                  </td>
                </tr>
              )}

              {loading && (
                <tr>
                  <td
                    colSpan={5}
                    className="p-10 text-center text-sm text-slate-400"
                  >
                    Đang tải danh sách bệnh nhân...
                  </td>
                </tr>
              )}

              {!loading &&
                patients.map((patient) => (
                  <PatientRow
                    key={patient.id}
                    patient={patient}
                    onSelect={() => onSelectPatient(patient)}
                  />
                ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function PatientRow({ patient, onSelect }) {
  const patientName =
    patient.benh_nhan?.ho_ten || "Chưa cập nhật";

  return (
    <tr
      className={`
        border-t hover:bg-slate-50
        ${patient.uu_tien ? "bg-red-50" : ""}
      `}
    >
      <td className="p-4">
        <div className="flex flex-col gap-1">
          <p className="font-semibold text-slate-800">
            {patientName}
          </p>

          {patient.thong_bao && (
            <span
              className={`
                inline-flex w-fit rounded-full px-3 py-1
                text-xs font-bold
                ${
                  patient.uu_tien
                    ? "bg-red-100 text-red-600"
                    : "bg-blue-100 text-blue-600"
                }
              `}
            >
              {patient.thong_bao}
            </span>
          )}
        </div>
      </td>

      <td className="p-4">
        {patient.gio_hen ? (
          <div>
            <p
              className={`
                text-sm font-bold
                ${
                  patient.uu_tien
                    ? "text-red-600"
                    : "text-blue-600"
                }
              `}
            >
              {patient.gio_hen}
            </p>

            <small className="text-slate-400">
              {patient.ngay_hen}
            </small>
          </div>
        ) : (
          <span className="text-sm text-slate-400">
            Khách thường
          </span>
        )}
      </td>

      <td className="p-4 text-sm text-slate-600">
        {patient.dich_vu?.ten_dich_vu || "—"}
      </td>

      <td className="p-4">
        <StatusBadge status={patient.trang_thai} />
      </td>

      <td className="p-4 text-center">
        <button
          type="button"
          onClick={onSelect}
          className={`
            rounded-xl px-4 py-2 text-sm font-semibold text-white
            ${
              patient.uu_tien
                ? "bg-red-600 hover:bg-red-700"
                : "bg-blue-600 hover:bg-blue-700"
            }
          `}
        >
          {patient.trang_thai === "hoan_thanh"
            ? "Xem phiếu"
            : patient.uu_tien
              ? "Ưu tiên khám"
              : "Tiếp nhận"}
        </button>
      </td>
    </tr>
  );
}