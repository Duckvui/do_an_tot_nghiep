import React from 'react';

const PrintPrescription = React.forwardRef(

  (

    {
      patient,
      prescription,
      symptoms,
      conclusion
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

        <div className="text-center mb-8">

          <h1 className="text-3xl font-bold">

            PHÒNG KHÁM NHA KHOA

          </h1>

          <p className="mt-2 text-lg">

            ĐƠN THUỐC

          </p>

        </div>

        {/* INFO */}

        <div className="space-y-3 mb-8 text-lg">

          <p>

            <strong>Họ tên:</strong>

            {' '}

            {
              patient?.benh_nhan?.ho_ten
            }

          </p>

          <p>

            <strong>Triệu chứng:</strong>

            {' '}

            {symptoms}

          </p>

          <p>

            <strong>Kết luận:</strong>

            {' '}

            {conclusion}

          </p>

        </div>

        {/* TABLE */}

        <table className="
          w-full
          border
          border-collapse
        ">

          <thead>

            <tr>

              <th className="
                border p-3
                text-left
              ">

                Thuốc

              </th>

              <th className="
                border p-3
              ">

                SL

              </th>

              <th className="
                border p-3
                text-left
              ">

                Hướng dẫn sử dụng

              </th>

            </tr>

          </thead>

          <tbody>

            {
              prescription.map(
                (item, index) => (

                  <tr key={index}>

                    <td className="border p-3">

                      {item.name}

                    </td>

                    <td className="border p-3 text-center">

                      {item.quantity}

                    </td>

                    <td className="border p-3">

                      {item.instruction}

                    </td>

                  </tr>
                )
              )
            }

          </tbody>

        </table>

        {/* FOOTER */}

        <div className="
          flex justify-end
          mt-20
        ">

          <div className="text-center">

            <p>

              Bác sĩ khám

            </p>

            <div className="h-24" />

            <p className="font-semibold">

              __________________

            </p>

          </div>

        </div>

      </div>
    );
  }
);

export default PrintPrescription;