export function PatientTable({ setShowModal }) {
  return (
    <div className="card">
      <div className="card-header d-flex justify-content-between">
        <h5>Quản lý Bệnh nhân</h5>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Thêm</button>
      </div>
      <div className="card-body">
        <table className="table table-hover">
          <thead className="table-light">
            <tr>
              <th>Họ tên</th>
              <th>Tuổi</th>
              <th>Giới tính</th>
              <th>Điện thoại</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Nguyễn Văn A</td>
              <td>30</td>
              <td>Nam</td>
              <td>0987xxxx</td>
              <td>
                <button className="btn btn-sm btn-warning me-2">Sửa</button>
                <button className="btn btn-sm btn-danger">Xóa</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
