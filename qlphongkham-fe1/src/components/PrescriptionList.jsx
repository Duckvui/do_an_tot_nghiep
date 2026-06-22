import React from 'react';

import {
  PrinterOutlined
} from '@ant-design/icons';

const PrescriptionList = ({

  prescription,
  setPrescription,

  updatePrescription,

  onOpenModal,

  printMedicalExam

}) => {

  return (

    <div className="space-y-4">

      {/* HEADER */}

      <div
        className="
          bg-gradient-to-r
          from-blue-600 to-cyan-500
          rounded-2xl
          p-5 text-white
        "
      >

        <div className="flex items-center justify-between">

          <div>

            <h3 className="text-lg font-bold">

              Kho thuốc

            </h3>

            <p
              className="
                text-sm text-blue-100 mt-1
              "
            >

              Tìm và thêm thuốc điều trị

            </p>

          </div>

          <button

            onClick={onOpenModal}

            className="
              h-11 px-5 rounded-xl
              bg-white text-blue-600
              hover:bg-slate-100
              text-sm font-bold
            "
          >

            Chọn thuốc

          </button>

        </div>

      </div>

      {/* LIST */}

      <div
        className="
          bg-white rounded-2xl
          shadow-sm border
          overflow-hidden
        "
      >

        <div
          className="
            px-5 py-4 border-b
            flex items-center justify-between
          "
        >

          <div>

            <h3
              className="
                text-lg font-bold
              "
            >

              Đơn thuốc

            </h3>

          </div>

          <span
            className="
              px-3 py-1 rounded-full
              bg-green-100
              text-green-700
              text-xs font-semibold
            "
          >

            {prescription.length} thuốc

          </span>

        </div>

        {

          prescription.length === 0 ? (

            <div className="p-10 text-center">

              Chưa có thuốc

            </div>

          ) : (

            <div
              className="
                max-h-[500px]
                overflow-auto
              "
            >

              {

                prescription.map((p, i) => (

                  <div

                    key={i}

                    className="
                      p-5 border-b
                    "
                  >

                    <div
                      className="
                        flex justify-between
                      "
                    >

                      <div>

                        <h4 className="font-bold">

                          {i + 1}. {p.name}

                        </h4>

                      </div>

                      <button

                        onClick={() =>

                          setPrescription(

                            prescription.filter(

                              (_, idx) => idx !== i
                            )
                          )
                        }

                        className="
                          w-9 h-9 rounded-xl
                          bg-red-50
                          text-red-500
                        "
                      >

                        ✕

                      </button>

                    </div>

                    <div
                      className="
                        grid grid-cols-12
                        gap-3 mt-4
                      "
                    >

                      <div className="col-span-4">

                        <label>

                          Số lượng

                        </label>

                        <input

                          type="text"

                          value={p.dosage}

                          onChange={(e) =>

                            updatePrescription(
                              i,
                              'dosage',
                              e.target.value
                            )
                          }

                          className="
                            w-full h-11
                            rounded-xl
                            border px-4
                          "
                        />

                      </div>

                      <div className="col-span-8">

                        <label>

                          Hướng dẫn

                        </label>

                        <input

                          type="text"

                          value={p.instruction}

                          onChange={(e) =>

                            updatePrescription(
                              i,
                              'instruction',
                              e.target.value
                            )
                          }

                          className="
                            w-full h-11
                            rounded-xl
                            border px-4
                          "
                        />

                      </div>

                    </div>

                  </div>
                ))
              }

            </div>
          )
        }

        {/* FOOTER */}

        <div
          className="
            p-5 bg-slate-50 border-t
          "
        >

          <button

            onClick={printMedicalExam}

            className="
              w-full h-12 rounded-xl
              border border-slate-300
              bg-white hover:bg-slate-100
              text-slate-700
              text-sm font-medium

              flex items-center
              justify-center
              gap-2
            "
          >

            <PrinterOutlined />

            In bill

          </button>

        </div>

      </div>

    </div>
  );
};

export default PrescriptionList;