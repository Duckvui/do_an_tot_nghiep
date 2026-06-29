const PrintDropdown = ({

  handlePrintPrescription,
  handlePrintIndication,
  handlePrintMedical

}) => {

  return (

    <div className="relative group">

      <button

        className="
          px-4 py-2 rounded-xl
          bg-blue-600 text-white
        "
      >

        In

      </button>

      <div
        className="
          absolute top-full right-0
          mt-2 bg-white border
          rounded-xl shadow-lg
          hidden group-hover:block
          overflow-hidden
          z-50
        "
      >

        <button

          onClick={handlePrintPrescription}

          className="
            w-full px-4 py-3
            text-left
            hover:bg-slate-100
          "
        >

          In đơn thuốc

        </button>

        <button

          onClick={handlePrintIndication}

          className="
            w-full px-4 py-3
            text-left
            hover:bg-slate-100
          "
        >

          In chỉ định

        </button>

        <button

          onClick={handlePrintMedical}

          className="
            w-full px-4 py-3
            text-left
            hover:bg-slate-100
          "
        >

          In khám bệnh

        </button>

      </div>

    </div>
  );
};

export default PrintDropdown;