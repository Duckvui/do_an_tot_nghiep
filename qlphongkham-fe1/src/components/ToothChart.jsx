
import React, {
  useState
} from "react";

const ToothChart = ({
  teethData = {},
  activeTooth,
  setActiveTooth,
  toggleToothDetail,
  diseaseList = [],
  methodList = [],
}) => {

  // =========================
  // INTERNAL AREA
  // =========================

  const [
    activeArea,
    setActiveArea
  ] = useState("rang");

  // =========================
  // TEETH
  // =========================

  const upperTeeth = [
    18, 17, 16, 15, 14, 13, 12, 11,
    21, 22, 23, 24, 25, 26, 27, 28,
  ];

  const lowerTeeth = [
    48, 47, 46, 45, 44, 43, 42, 41,
    31, 32, 33, 34, 35, 36, 37, 38,
  ];

  // =========================
  // SELECT AREA
  // =========================

  const handleSelectArea = (
    area
  ) => {

    setActiveArea(area);

    if (area === "rang") {

      setActiveTooth(null);

    } else {

      setActiveTooth(area);
    }
  };

  // =========================
  // GET TITLE
  // =========================

  const getTitle = () => {

    if (activeArea === "ham_tren") {

      return "Hàm trên";
    }

    if (activeArea === "ham_duoi") {

      return "Hàm dưới";
    }

    if (activeArea === "toan_ham") {

      return "Toàn hàm";
    }

    return `Răng ${activeTooth}`;
  };

  // =========================
  // CURRENT DATA
  // =========================

  const currentData =
    teethData?.[activeTooth] || {};

  // =========================
  // TOOTH COLOR
  // =========================

  const getToothClass = (
    t,
    isUpper
  ) => {

    // HÀM TRÊN

    if (
      activeArea === "ham_tren"
      && isUpper
    ) {

      return `
        bg-blue-600
        text-white
        border-blue-600
        scale-105
      `;
    }

    // HÀM DƯỚI

    if (
      activeArea === "ham_duoi"
      && !isUpper
    ) {

      return `
        bg-orange-500
        text-white
        border-orange-500
        scale-105
      `;
    }

    // TOÀN HÀM

    if (
      activeArea === "toan_ham"
    ) {

      return `
        bg-emerald-600
        text-white
        border-emerald-600
        scale-105
      `;
    }

    // ACTIVE TOOTH

    if (
      activeTooth === t
    ) {

      return `
        bg-blue-600
        text-white
        border-blue-600
        scale-105
      `;
    }

    // DISEASE

    if (
      teethData?.[t]
        ?.diseases
        ?.length > 0
    ) {

      return `
        bg-yellow-100
        text-yellow-700
        border-yellow-200
      `;
    }

    // DEFAULT

    return `
      bg-slate-50
      text-slate-700
      border-slate-200
      hover:bg-slate-100
    `;
  };

  return (

    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">

      {/* HEADER */}

      <div className="flex items-center justify-between mb-5">

        <div>

          <h2 className="text-lg font-bold text-slate-800">

            Sơ đồ răng

          </h2>

          <p className="text-sm text-slate-400 mt-1">

            Chọn răng hoặc hàm để khám

          </p>

        </div>

      </div>

      {/* AREA */}

      <div className="flex gap-2 flex-wrap mb-6">

        <button

          onClick={() =>
            handleSelectArea("rang")
          }

          className={`
            px-4 py-2 rounded-xl text-sm font-semibold

            ${
              activeArea === "rang"

                ? "bg-blue-600 text-white"

                : "bg-slate-100"
            }
          `}
        >

          Theo răng

        </button>

        <button

          onClick={() =>
            handleSelectArea("ham_tren")
          }

          className={`
            px-4 py-2 rounded-xl text-sm font-semibold

            ${
              activeArea === "ham_tren"

                ? "bg-purple-600 text-white"

                : "bg-slate-100"
            }
          `}
        >

          Hàm trên

        </button>

        <button

          onClick={() =>
            handleSelectArea("ham_duoi")
          }

          className={`
            px-4 py-2 rounded-xl text-sm font-semibold

            ${
              activeArea === "ham_duoi"

                ? "bg-orange-500 text-white"

                : "bg-slate-100"
            }
          `}
        >

          Hàm dưới

        </button>

        <button

          onClick={() =>
            handleSelectArea("toan_ham")
          }

          className={`
            px-4 py-2 rounded-xl text-sm font-semibold

            ${
              activeArea === "toan_ham"

                ? "bg-emerald-600 text-white"

                : "bg-slate-100"
            }
          `}
        >

          Toàn hàm

        </button>

      </div>

      {/* UPPER */}

      <div className="flex flex-wrap justify-center gap-2 mb-4">

        {
          upperTeeth.map((t) => (

            <button

              key={t}

              onClick={() => {

                setActiveArea("rang");

                setActiveTooth(t);
              }}

              className={`
                w-11 h-14 rounded-2xl
                text-xs font-bold border shadow-sm
                transition-all duration-200

                ${getToothClass(
                  t,
                  true
                )}
              `}
            >

              {t}

            </button>
          ))
        }

      </div>

      {/* LINE */}

      <div className="w-full flex items-center gap-4 mb-4">

        <div className="flex-1 h-px bg-slate-200"></div>

        <span className="text-xs text-slate-400 font-semibold">

          CUNG HÀM

        </span>

        <div className="flex-1 h-px bg-slate-200"></div>

      </div>

      {/* LOWER */}

      <div className="flex flex-wrap justify-center gap-2">

        {
          lowerTeeth.map((t) => (

            <button

              key={t}

              onClick={() => {

                setActiveArea("rang");

                setActiveTooth(t);
              }}

              className={`
                w-11 h-14 rounded-2xl
                text-xs font-bold border shadow-sm
                transition-all duration-200

                ${getToothClass(
                  t,
                  false
                )}
              `}
            >

              {t}

            </button>
          ))
        }

      </div>

      {/* DETAIL */}

      {
        activeTooth && (

          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden">

            <div className="px-5 py-4 bg-white border-b">

              <h3 className="text-lg font-bold text-blue-600">

                {getTitle()}

              </h3>

            </div>

            <div className="grid grid-cols-12">

              {/* DISEASE */}

              <div className="col-span-12 xl:col-span-6 p-5 border-r border-slate-200">

                <h4 className="text-sm font-bold text-slate-700 mb-4">

                  Bệnh lý

                </h4>

                <div className="flex flex-wrap gap-2">

                  {
                    diseaseList.map((d) => (

                      <button

                        key={d}

                        onClick={() =>

                          toggleToothDetail(
                            activeTooth,
                            d,
                            "diseases"
                          )
                        }

                        className={`
                          px-4 py-2 rounded-xl text-sm font-semibold

                          ${
                            currentData
                              ?.diseases
                              ?.includes(d)

                              ? "bg-red-500 text-white"

                              : "bg-white border border-slate-200"
                          }
                        `}
                      >

                        {d}

                      </button>
                    ))
                  }

                </div>

              </div>

              {/* METHOD */}

              <div className="col-span-12 xl:col-span-6 p-5">

                <h4 className="text-sm font-bold text-slate-700 mb-4">

                  Điều trị

                </h4>

                <div className="flex flex-wrap gap-2">

                  {
                    methodList.map((m) => (

                      <button

                        key={m}

                        onClick={() =>

                          toggleToothDetail(
                            activeTooth,
                            m,
                            "methods"
                          )
                        }

                        className={`
                          px-4 py-2 rounded-xl text-sm font-semibold

                          ${
                            currentData
                              ?.methods
                              ?.includes(m)

                              ? "bg-green-600 text-white"

                              : "bg-white border border-slate-200"
                          }
                        `}
                      >

                        {m}

                      </button>
                    ))
                  }

                </div>

              </div>

            </div>

          </div>
        )
      }

    </div>
  );
};

export default ToothChart;