import React from 'react';

const PrintHoaDonThuoc = React.forwardRef(

  (

    {
      customer,
      prescription = [],
      tongTien = 0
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

            HÓA ĐƠN THUỐC

          </p>

        </div>

        <div className="text-sm italic text-right">

          Ngày {new Date().getDate()}

          tháng {new Date().getMonth() + 1}

          năm {new Date().getFullYear()}

        </div>

        {/* THÔNG TIN KHÁCH */}

        <div
          className="
            space-y-4
            text-lg
            mt-5
          "
        >

          <p>

            <strong>Khách hàng:</strong>

            {' '}

            {
              customer?.ten_khach
              ||
              'Không có'
            }

          </p>

          <p>

            <strong>Địa chỉ:</strong>

            {' '}

            {
              customer?.dia_chi
              ||
              'Không có'
            }

          </p>

          <p>

            <strong>Số điện thoại:</strong>

            {' '}

            {
              customer?.so_dien_thoai
              ||
              'Không có'
            }

          </p>

        </div>

        {/* DANH SÁCH THUỐC */}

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

                      SL

                    </th>

                    <th className="border p-3">

                      Liều dùng

                    </th>

                    <th className="border p-3">

                      Đơn giá

                    </th>

                    <th className="border p-3">

                      Thành tiền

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
                              item.ten_thuoc
                            }

                          </td>

                          <td
                            className="
                              border p-3
                              text-center
                            "
                          >

                            {
                              item.so_luong
                            }

                          </td>

                          <td className="border p-3">

                            {
                              item.lieu_dung
                            }

                          </td>

                          <td
                            className="
                              border p-3
                              text-right
                            "
                          >

                            {
                              Number(
                                item.don_gia
                              ).toLocaleString()
                            } đ

                          </td>

                          <td
                            className="
                              border p-3
                              text-right
                            "
                          >

                            {
                              (
                                item.so_luong *
                                item.don_gia
                              ).toLocaleString()
                            } đ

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

        {/* TỔNG */}

        <div
          className="
            mt-8
            text-right
            text-xl
            font-bold
          "
        >

          Tổng tiền:

          {' '}

          {
            Number(
              tongTien
            ).toLocaleString()
          } đ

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

              Người lập hóa đơn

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

export default PrintHoaDonThuoc;
