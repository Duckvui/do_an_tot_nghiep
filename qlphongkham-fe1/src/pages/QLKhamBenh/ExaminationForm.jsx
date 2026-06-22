import MedicineModal from '../../components/MedicineModel';

import ToothChart from '../../components/ToothChart';

import PrescriptionList from './PrescriptionList';

import DiagnosisTable from '../../components/DiagnosisTable';

const ExaminationForm = (props) => {

  return (

    <>

      <div className="flex gap-4">

        <div className="flex-1 space-y-4">

          <textarea

            value={props.symptoms}

            onChange={(e) =>
              props.setSymptoms(
                e.target.value
              )
            }

          />

          <ToothChart

            teethData={props.teethData}

            activeTooth={props.activeTooth}

            setActiveTooth={
              props.setActiveTooth
            }

            diseaseList={
              props.diseaseList
            }

            methodList={
              props.methodList
            }

          />

          <DiagnosisTable
            teethData={props.teethData}
          />

          <textarea

            value={props.conclusion}

            onChange={(e) =>
              props.setConclusion(
                e.target.value
              )
            }

          />

        </div>

        <PrescriptionList

          prescription={
            props.prescription
          }

          setPrescription={
            props.setPrescription
          }

          onOpenModal={() =>
            props.setShowStockModal(true)
          }

        />

      </div>

      <MedicineModal

        show={props.showStockModal}

        onClose={() =>
          props.setShowStockModal(false)
        }

        onAdd={(medicine) =>

          props.setPrescription([

            ...props.prescription,

            medicine

          ])
        }

        medicineStock={
          props.medicineStock
        }

      />

    </>
  );
};

export default ExaminationForm;