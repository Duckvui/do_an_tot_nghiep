const TableBenhNhan= ({

  allPatients,
  statusFilter,
  setStatusFilter,
  handleStartExamining

}) => {

  const filteredPatients =

    allPatients.filter(patient => {

      if (statusFilter === 'waiting') {

        return (
          patient.trang_thai ===
          'cho_kham'
        );
      }

      if (statusFilter === 'done') {

        return (
          patient.trang_thai ===
          'hoan_thanh'
        );
      }

      return true;
    });

  return (

    <div className="p-4">

      <div className="flex gap-2 mb-4">

        <button
          onClick={() =>
            setStatusFilter('all')
          }
        >
          Tất cả
        </button>

        <button
          onClick={() =>
            setStatusFilter('waiting')
          }
        >
          Chưa khám
        </button>

        <button
          onClick={() =>
            setStatusFilter('done')
          }
        >
          Hoàn thành
        </button>

      </div>

      <table className="w-full">

        <tbody>

          {
            filteredPatients.map(patient => (

              <tr key={patient.id}>

                <td>
                  {
                    patient.benh_nhan?.ho_ten
                  }
                </td>

                <td>

                  <button

                    onClick={() =>
                      handleStartExamining(patient)
                    }

                  >

                    Tiếp nhận

                  </button>

                </td>

              </tr>
            ))
          }

        </tbody>

      </table>

    </div>
  );
};

export default PatientTable;