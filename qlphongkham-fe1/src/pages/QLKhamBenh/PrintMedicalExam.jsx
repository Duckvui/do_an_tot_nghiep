import React from 'react';

const PrintMedicalExam = React.forwardRef(

  (

    {
      patient,
      symptoms,
      conclusion,
      prescription = []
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

            ĐƠN THUỐC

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

        </div>

        {/* ĐƠN THUỐC */}

        <div className="mt-10">

          <h2 className="text-2xl font-bold mb-5">

            Danh sách thuốc

          </h2>

          {

            prescription.length === 0 ? (

              <div
                className="
                  border rounded-xl
                  p-5 text-center
                  text-slate-500
                "
              >

                Không có thuốc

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

                      Tên thuốc

                    </th>

                    <th className="border p-3">

                      Số lượng

                    </th>

                    <th className="border p-3">

                      Hướng dẫn sử dụng

                    </th>

                  </tr>

                </thead>

                <tbody>

                  {

                    prescription.map(

                      (item, index) => (

                        <tr key={index}>

                          <td
                            className="
                              border p-3
                              text-center
                            "
                          >

                            {index + 1}

                          </td>

                          <td className="border p-3">

                            {
                              item.name
                              ||
                              item.ten_thuoc
                              ||
                              'Không có tên'
                            }

                          </td>

                          <td
                            className="
                              border p-3
                              text-center
                            "
                          >

                            {
                              item.quantity
                              ||
                              item.dosage
                              ||
                              1
                            }

                          </td>

                          <td className="border p-3">

                            {
                              item.instruction
                              ||
                              'Không có'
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

export default PrintMedicalExam;