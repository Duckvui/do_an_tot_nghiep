import React from 'react';

const PrintIndication = React.forwardRef(

  (

    {
  patient,
  symptoms,
  conclusion,
  teethData,
  phong
},

    ref

  ) => {

    return (

      <div

        ref={ref}

        className="
          w-[794px]
          min-h-[1123px]
          bg-white
          mx-auto
          p-10
          text-black
        "
      >

        {/* HEADER */}

        <div className="text-center mb-10">

          <h1 className="text-3xl font-bold">

            PHÒNG KHÁM NHA KHOA DV

          </h1>

          <p className="mt-2 text-lg font-semibold">

            PHIẾU CHỈ ĐỊNH

          </p>

        </div>
          <div className="text-sm italic text-right">
            Ngày {new Date().getDate()} tháng {new Date().getMonth() + 1} năm {new Date().getFullYear()}
          </div>
        {/* THÔNG TIN BỆNH NHÂN */}

        <div
          className="
            space-y-4
            text-lg
          "
        >

          <p>

            <strong>Họ tên:</strong>

            {' '}

            {
              patient?.benh_nhan?.ho_ten
              ||
              'Không có'
            }

          </p>

          <p>

            <strong>Triệu chứng:</strong>

            {' '}

            {
              symptoms
              ||
              'Không có'
            }

          </p>
          
          <p>

            <strong>Kết luận:</strong>

            {' '}

            {
              conclusion
              ||
              'Không có'
            }

          </p>
            <p>

        <strong>Phòng chỉ định:</strong>

        {' '}

        {
          phong?.ten_phong
          ||
          'Không có'
        }

      </p>

      <p>

        <strong>Bác sĩ thực hiện:</strong>

        {' '}

        {
          phong?.bac_si?.ho_ten
          ||

          phong?.bac_si_id

          ||

          'Không có'
        }

      </p>
        </div>

        {/* BẢNG CHỈ ĐỊNH */}

        <div className="mt-10">

          <h2 className="text-2xl font-bold mb-5">

            Danh sách chỉ định

          </h2>

          {

            Object.keys(
              teethData || {}
            ).length === 0

            ? (

              <div
                className="
                  border rounded-xl
                  p-5 text-center
                  text-slate-500
                "
              >

                Không có chỉ định

              </div>

            ) : (

              <table
                className="
                  w-full
                  border-collapse
                  border
                  text-base
                "
              >

                <thead>

                  <tr className="bg-slate-100">

                    <th className="border p-3">

                      STT

                    </th>

                    <th className="border p-3">

                      Răng

                    </th>

                    <th className="border p-3">

                      Chỉ định điều trị

                    </th>

                  </tr>

                </thead>

                <tbody>

                  {

                    Object.entries(
                      teethData || {}
                    ).map(

                      ([tooth, data], index) => (

                        <tr key={tooth}>

                          <td
                            className="
                              border p-3
                              text-center
                            "
                          >

                            {index + 1}

                          </td>

                          <td
                            className="
                              border p-3
                              text-center
                            "
                          >

                            {tooth}

                          </td>

                          <td className="border p-3">

                            {

                              data.methods
                              ?.length > 0

                              ? (

                                data.methods.join(', ')
                              )

                              : (

                                'Không có'
                              )
                            }

                          </td>

                        </tr>
                      )
                    )
                  }

                </tbody>

              </table>
            )
          }

        </div>

        {/* FOOTER */}

        <div
          className="
            flex justify-end
            mt-24
          "
        >

          <div className="text-center">

            <p className="mb-20">

              Bác sĩ khám

            </p>

            <p className="font-semibold">

              __________________

            </p>

          </div>

        </div>

      </div>
    );
  }
);

export default PrintIndication;