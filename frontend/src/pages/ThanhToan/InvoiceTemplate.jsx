import React from 'react';

const formatCurrencyValue = (value) => {
  if (value === null || value === undefined) return 0;
  if (typeof value === 'number') return Math.round(value);
  
  return Math.round(
    Number(
      value
        .toString()
        .replace(/,/g, '')   
        .replace(/đ/g, '')   
        .trim()
    ) || 0
  );
};

export const InvoiceTemplate = React.forwardRef(({ data }, ref) => {
  if (!data) return null;

  const safeData = data || {};
  const bn = safeData?.benh_nhan || {};
  const chiTiet = safeData?.chi_tiet || [];

  // KHÔNG CÒN LỖI 0Đ: Đọc từ tổng hóa đơn hoặc fallback từ tổng dữ liệu lượt khám hiện tại
  const tongCong = formatCurrencyValue(safeData?.tong_tien || safeData?.hoa_don?.tong_tien || safeData?.tong_tien_mat_thu);

  // Lấy chi tiết dòng tiền kế toán thực tế
  const tienMatKhachDua = formatCurrencyValue(safeData?.tien_mat_khach_dua !== undefined ? safeData.tien_mat_khach_dua : safeData?.hoa_don?.tien_mat_khach_dua);
  const tienChuyenKhoan = formatCurrencyValue(safeData?.tien_chuyen_khoan !== undefined ? safeData.tien_chuyen_khoan : safeData?.hoa_don?.tien_chuyen_khoan);
  const tienTraLai = formatCurrencyValue(safeData?.tien_tra_lai !== undefined ? safeData.tien_tra_lai : safeData?.hoa_don?.tien_tra_lai);

  // Xác định chuỗi hiển thị phương thức
  const method = safeData?.phuong_thuc_thanh_toan || safeData?.hoa_don?.phuong_thuc_thanh_toan || 'tien_mat';
  let phuongThucChu = 'Tiền mặt';
  if (method === 'chuyen_khoan') phuongThucChu = 'Chuyển khoản';
  if (method === 'hon_hop') phuongThucChu = 'Hỗn hợp (Tiền mặt + CK)';

  return (
    <div
      ref={ref}
      style={{
        padding: '40px',
        color: '#000',
        background: '#fff',
        fontFamily: 'Arial, sans-serif',
        lineHeight: '1.6'
      }}
    >
      {/* THÔNG TIN PHÒNG KHÁM */}
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h2 style={{ textTransform: 'uppercase', margin: 0, letterSpacing: '1px' }}>
          Nha Khoa Chỉnh Nha
        </h2>
        <p style={{ margin: '4px 0' }}>Địa chỉ: 175 Tây sơn , quận Đống Đa Hà Nội</p>
        <p style={{ margin: '4px 0' }}>Điện thoại: 090.xxx.xxxx</p>

        <div style={{ borderBottom: '2px solid #000', marginTop: '15px' }} />

        <h2 style={{ marginTop: '25px', marginBottom: '10px' }}>HÓA ĐƠN THANH TOÁN</h2>

        <p style={{ fontStyle: 'italic', margin: 0 }}>
          Mã Tiếp Đón: #TD-{safeData.id} {safeData.hoa_don?.id && `- Số HD: #HD-${safeData.hoa_don.id}`}
        </p>
        <p style={{ fontStyle: 'italic', margin: '4px 0 0 0', fontSize: '13px', color: '#333' }}>
          Ngày lập phiếu: {new Date().toLocaleDateString('vi-VN')} {new Date().toLocaleTimeString('vi-VN')}
        </p>
      </div>

      {/* THÔNG TIN BỆNH NHÂN */}
      <div
        style={{
          marginBottom: '35px',
          fontSize: '15px',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '12px 40px',
          padding: '12px',
          border: '1px dashed #000',
          borderRadius: '4px'
        }}
      >
        <p style={{ margin: 0 }}><strong>Khách hàng:</strong> {bn.ho_ten || '---'}</p>
        <p style={{ margin: 0 }}><strong>Mã số bệnh nhân:</strong> {bn.ma_bn || bn.id || '---'}</p>
        <p style={{ margin: 0 }}><strong>Số điện thoại:</strong> {bn.so_dien_thoai || '---'}</p>
        <p style={{ margin: 0 }}><strong>Ngày sinh:</strong> {bn.ngay_sinh || '---'}</p>
        <p style={{ margin: 0 }}><strong>Địa chỉ:</strong> {bn.dia_chi || '---'}</p>
        <p style={{ margin: 0 }}><strong>Giới tính:</strong> {bn.gioi_tinh || '---'}</p>
      </div>

      {/* BẢNG LIỆ KÊ CHI TIẾT */}
      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          marginBottom: '25px',
          fontSize: '15px'
        }}
      >
        <thead>
          <tr style={{ borderBottom: '2px solid #000' }}>
            <th style={{ textAlign: 'left', padding: '10px 5px', fontWeight: 'bold' }}>
              Nội dung hạng mục (Dịch vụ / Chỉ định / Thuốc)
            </th>
            <th style={{ textAlign: 'right', padding: '10px 5px', fontWeight: 'bold', width: '150px' }}>
              Thành tiền
            </th>
          </tr>
        </thead>

        <tbody>
          {chiTiet.length === 0 ? (
            <tr>
              <td colSpan="2" style={{ textAlign: 'center', padding: '20px', color: '#666', fontStyle: 'italic' }}>
                Không có dữ liệu chi phí phát sinh cho lượt khám này.
              </td>
            </tr>
          ) : (
            chiTiet.map((item, index) => (
              <tr key={index} style={{ borderBottom: '1px dotted #444' }}>
                <td style={{ padding: '12px 5px' }}>
                  {item.ten_dich_vu || item.ten_thuoc || item.ten || 'Dịch vụ phát sinh'}
                </td>
                <td style={{ textAlign: 'right', padding: '12px 5px', fontWeight: '500' }}>
                  {formatCurrencyValue(item?.don_gia || item?.gia).toLocaleString()}đ
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* CHI TIẾT DÒNG TIỀN KẾ TOÁN IN TRÊN PHIẾU */}
      <div style={{ float: 'right', width: '340px', marginBottom: '20px', fontSize: '14px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 0' }}>
          <span>Hình thức thanh toán:</span>
          <strong>{phuongThucChu}</strong>
        </div>
        {method !== 'chuyen_khoan' && (
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 0' }}>
            <span>Tiền mặt khách đưa:</span>
            <span>{tienMatKhachDua.toLocaleString()}đ</span>
          </div>
        )}
        {method !== 'tien_mat' && (
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 0' }}>
            <span>Số tiền nhận chuyển khoản:</span>
            <span>{tienChuyenKhoan.toLocaleString()}đ</span>
          </div>
        )}
        {method === 'tien_mat' && (
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 0' }}>
            <span>Tiền trả lại (thối lại):</span>
            <span>{tienTraLai.toLocaleString()}đ</span>
          </div>
        )}
        <div style={{ borderTop: '1px dashed #000', margin: '6px 0' }}></div>
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0' }}>
          <span style={{ fontSize: '16px', fontWeight: 'bold' }}>TỔNG TIỀN PHẢI THU:</span>
          <span style={{ fontSize: '18px', fontWeight: 'bold', textDecoration: 'underline' }}>
            {tongCong.toLocaleString()}đ
          </span>
        </div>
      </div>

      <div style={{ clear: 'both' }}></div>

      {/* CHỮ KÝ */}
      <div
        style={{
          marginTop: '40px',
          display: 'flex',
          justifyContent: 'space-between',
          pageBreakInside: 'avoid'
        }}
      >
        <div style={{ textAlign: 'center', width: '220px' }}>
          <p style={{ margin: '0 0 4px 0' }}><strong>Khách hàng / Bệnh nhân</strong></p>
          <p style={{ fontSize: '12px', margin: 0, fontStyle: 'italic', color: '#444' }}>(Ký, ghi rõ họ tên)</p>
        </div>

        <div style={{ textAlign: 'center', width: '220px' }}>
          <p style={{ margin: '0 0 4px 0' }}><strong>Nhân viên thu ngân</strong></p>
          <p style={{ fontSize: '12px', margin: 0, fontStyle: 'italic', color: '#444' }}>(Ký, ghi rõ họ tên)</p>
        </div>
      </div>
    </div>
  );
});