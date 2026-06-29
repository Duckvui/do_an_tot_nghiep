import React from 'react';

const DiagnosisTable = ({
  teethData
}) => {

  const activeTeethIds =

    Object.keys(teethData).filter(

      id =>

        teethData[id].diseases.length > 0

        ||

        teethData[id].methods.length > 0
    );

  return (

    <div
      className="
        bg-white rounded-2xl
        shadow-sm border border-slate-100
        overflow-hidden
      "
    >

      {/* HEADER */}

      <div
        className="
          px-5 py-4 border-b
          flex items-center justify-between
        "
      >

        <div>

          <h2
            className="
              text-lg font-bold
              text-slate-800
            "
          >

            Chi tiết chẩn đoán

          </h2>

          <p
            className="
              text-sm text-slate-400 mt-1
            "
          >

            Danh sách răng cần điều trị

          </p>

        </div>

        <span
          className="
            px-3 py-1 rounded-full
            bg-blue-100
            text-blue-700
            text-xs font-semibold
          "
        >

          {activeTeethIds.length} răng

        </span>

      </div>

      {/* EMPTY */}

      {
        activeTeethIds.length === 0 ? (

          <div
            className="
              py-16 px-6
              text-center
            "
          >

            <h3
              className="
                text-lg font-bold
                text-slate-700
              "
            >

              Chưa có chẩn đoán

            </h3>

            <p
              className="
                text-sm text-slate-400
                mt-2
              "
            >

              Hãy chọn răng để bắt đầu khám

            </p>

          </div>

        ) : (

          <div className="overflow-auto">

            <table className="w-full">

              <thead
                className="
                  bg-slate-50 border-b
                "
              >

                <tr>

                  <th
                    className="
                      px-5 py-4
                      text-left
                      text-sm font-bold
                      text-slate-700
                      w-28
                    "
                  >

                    Răng

                  </th>

                  <th
                    className="
                      px-5 py-4
                      text-left
                      text-sm font-bold
                      text-slate-700
                    "
                  >

                    Bệnh lý

                  </th>

                  <th
                    className="
                      px-5 py-4
                      text-left
                      text-sm font-bold
                      text-slate-700
                    "
                  >

                    Điều trị

                  </th>

                </tr>

              </thead>

              <tbody>

                {
                  activeTeethIds.map(id => (

                    <tr
                      key={id}
                      className="
                        border-b
                        hover:bg-slate-50
                        transition
                      "
                    >

                      {/* TOOTH */}

                      <td className="px-5 py-4">

                        <div
                          className="
                            w-12 h-12 rounded-xl
                            bg-blue-100
                            flex items-center justify-center
                            text-blue-600
                            font-bold
                          "
                        >

                          {id}

                        </div>

                      </td>

                      {/* DISEASE */}

                      <td className="px-5 py-4">

                        <div className="flex flex-wrap gap-2">

                          {
                            teethData[id]
                              .diseases
                              .length > 0

                              ? (

                                teethData[id]
                                  .diseases
                                  .map((d, index) => (

                                    <span

                                      key={index}

                                      className="
                                        px-3 py-1 rounded-full
                                        bg-red-100
                                        text-red-700
                                        text-xs font-semibold
                                      "
                                    >

                                      {d}

                                    </span>
                                  ))
                              )

                              : (

                                <span
                                  className="
                                    text-sm text-slate-400
                                  "
                                >

                                  Không có

                                </span>
                              )
                          }

                        </div>

                      </td>

                      {/* METHOD */}

                      <td className="px-5 py-4">

                        <div className="flex flex-wrap gap-2">

                          {
                            teethData[id]
                              .methods
                              .length > 0

                              ? (

                                teethData[id]
                                  .methods
                                  .map((m, index) => (

                                    <span

                                      key={index}

                                      className="
                                        px-3 py-1 rounded-full
                                        bg-green-100
                                        text-green-700
                                        text-xs font-semibold
                                      "
                                    >

                                      {m}

                                    </span>
                                  ))
                              )

                              : (

                                <span
                                  className="
                                    text-sm text-slate-400
                                  "
                                >

                                  Không có

                                </span>
                              )
                          }

                        </div>

                      </td>

                    </tr>
                  ))
                }

              </tbody>

            </table>

          </div>
        )
      }

    </div>
  );
};

export default DiagnosisTable;