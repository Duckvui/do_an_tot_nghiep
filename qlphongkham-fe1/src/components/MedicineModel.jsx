import React, { useState } from 'react';

const MedicineModal = ({
  show,
  onClose,
  onAdd,
  medicineStock
}) => {

  const [searchQuery, setSearchQuery] =
    useState("");

  if (!show) return null;

  const filteredMedicines =

    medicineStock.filter(m =>

      m.name
        .toLowerCase()
        .includes(
          searchQuery.toLowerCase()
        )
    );

  return (

    <div
      className="
        fixed inset-0 z-50
        bg-black/40
        flex items-center justify-center
        p-4
      "
    >

      <div
        className="
          w-full max-w-6xl
          bg-white rounded-3xl
          shadow-2xl
          overflow-hidden
          animate-in fade-in zoom-in
        "
      >

        {/* HEADER */}

        <div
          className="
            px-6 py-4
            bg-gradient-to-r
            from-blue-600 to-cyan-500
            text-white
          "
        >

          <div className="flex items-center justify-between">

            <div>

              <h2
                className="
                  text-xl font-bold
                "
              >

                Kho thuốc nha khoa

              </h2>

              <p
                className="
                  text-sm text-blue-100 mt-1
                "
              >

                Chọn thuốc và kê liều dùng

              </p>

            </div>

            <button

              onClick={onClose}

              className="
                w-10 h-10 rounded-xl
                bg-white/20 hover:bg-white/30
                transition
                flex items-center justify-center
                text-xl
              "
            >

              ✕

            </button>

          </div>

        </div>

        {/* SEARCH */}

        <div className="p-5 border-b border-slate-100">

          <div className="relative">

            <input

              type="text"

              placeholder="Tìm thuốc nhanh..."

              value={searchQuery}

              onChange={(e) =>
                setSearchQuery(
                  e.target.value
                )
              }

              className="
                w-full h-12 pl-12 pr-4
                rounded-2xl
                border border-slate-200
                bg-slate-50
                outline-none
                focus:ring-2
                focus:ring-blue-500
                text-sm
              "
            />

            <span
              className="
                absolute left-4 top-1/2
                -translate-y-1/2
                text-slate-400
              "
            >

              🔍

            </span>

          </div>

        </div>

        {/* TABLE */}

        <div
          className="
            overflow-auto
            max-h-[500px]
          "
        >

          <table className="w-full">

            <thead
              className="
                bg-slate-50
                sticky top-0 z-10
              "
            >

              <tr>

                <th
                  className="
                    text-left px-5 py-4
                    text-sm font-bold
                    text-slate-700
                  "
                >

                  Thuốc

                </th>

                <th
                  className="
                    text-left px-5 py-4
                    text-sm font-bold
                    text-slate-700
                    w-28
                  "
                >

                  Đơn vị

                </th>

                <th
                  className="
                    text-left px-5 py-4
                    text-sm font-bold
                    text-slate-700
                    w-32
                  "
                >

                  Số lượng

                </th>

                <th
                  className="
                    text-left px-5 py-4
                    text-sm font-bold
                    text-slate-700
                  "
                >

                  Liều dùng

                </th>

                <th
                  className="
                    text-center px-5 py-4
                    text-sm font-bold
                    text-slate-700
                    w-36
                  "
                >

                  Thao tác

                </th>

              </tr>

            </thead>

            <tbody>

              {
                filteredMedicines.map(m => (

                  <tr
                    key={m.id}
                    className="
                      border-t
                      hover:bg-slate-50
                      transition
                    "
                  >

                    {/* NAME */}

                    <td className="px-5 py-4">

                      <div
                        className="
                          flex items-center gap-3
                        "
                      >

                        <div
                          className="
                            w-11 h-11 rounded-xl
                            bg-blue-100
                            flex items-center justify-center
                            text-blue-600
                            text-lg
                          "
                        >

                          💊

                        </div>

                        <div>

                          <p
                            className="
                              font-semibold
                              text-slate-800
                            "
                          >

                            {m.name}

                          </p>

                        </div>

                      </div>

                    </td>

                    {/* UNIT */}

                    <td
                      className="
                        px-5 py-4
                        text-sm text-slate-600
                      "
                    >

                      {m.unit}

                    </td>

                    {/* QTY */}

                    <td className="px-5 py-4">

                      <input

                        type="number"

                        id={`qty-${m.id}`}

                        defaultValue="10"

                        className="
                          w-24 h-10
                          rounded-xl
                          border border-slate-200
                          px-3 text-sm
                          outline-none
                          focus:ring-2
                          focus:ring-blue-500
                        "
                      />

                    </td>

                    {/* INSTRUCTION */}

                    <td className="px-5 py-4">

                      <input

                        type="text"

                        id={`inst-${m.id}`}

                        defaultValue="Sáng 1, Chiều 1"

                        className="
                          w-full h-10
                          rounded-xl
                          border border-slate-200
                          px-3 text-sm
                          outline-none
                          focus:ring-2
                          focus:ring-blue-500
                        "
                      />

                    </td>

                    {/* ACTION */}

                    <td
                      className="
                        px-5 py-4
                        text-center
                      "
                    >

                      <button

                        className="
                          px-4 py-2 rounded-xl
                          bg-green-600
                          hover:bg-green-700
                          text-white
                          text-sm font-semibold
                          transition
                        "

                        onClick={() => {

                          const qty =

                            document.getElementById(
                              `qty-${m.id}`
                            ).value;

                          const inst =

                            document.getElementById(
                              `inst-${m.id}`
                            ).value;

                          onAdd({

                            ...m,

                            dosage: qty,

                            instruction: inst
                          });
                        }}
                      >

                        + Thêm

                      </button>

                    </td>

                  </tr>
                ))
              }

            </tbody>

          </table>

        </div>

        {/* FOOTER */}

        <div
          className="
            px-6 py-4
            bg-slate-50
            border-t border-slate-100
            flex justify-end
          "
        >

          <button

            onClick={onClose}

            className="
              h-11 px-5 rounded-xl
              bg-slate-700 hover:bg-slate-800
              text-white
              text-sm font-semibold
              transition
            "
          >

            Hoàn tất & Đóng

          </button>

        </div>

      </div>

    </div>
  );
};

export default MedicineModal;