export function ModalAdd({ showModal, setShowModal }) {
  if (!showModal) return null;

  return (
    <div className="modal d-block" style={{ background: "rgba(0,0,0,0.5)" }}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Thêm bệnh nhân</h5>
            <button className="btn-close" onClick={() => setShowModal(false)}></button>
          </div>
          <div className="modal-body">
            <input className="form-control mb-2" placeholder="Họ tên" />
            <input className="form-control mb-2" placeholder="Tuổi" />
            <input className="form-control mb-2" placeholder="SĐT" />
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Hủy</button>
            <button className="btn btn-primary">Lưu</button>
          </div>
        </div>
      </div>
    </div>
  );
}