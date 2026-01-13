import { makeAutoObservable } from "mobx";
import { LabResult } from "../classes/LabResultClass";
import patientStore from "./PatientStore";
import dayjs from "dayjs";

// Example list of possible labs
export const LABOR_LISTE = [
  "Labor Berlin",
  "Labor München",
  "Labor Hamburg",
  "Labor Köln",
  "Labor Frankfurt"
];

class LabResultStore {
  labResults = [];

  constructor() {
    makeAutoObservable(this);

    // Example lab results for a few patients
    this.labResults = [
      new LabResult({
        id: 1,
        patientId: patientStore.patients[0]?.id, // Lena Schmidt
        datum: dayjs().subtract(2, "day"),
        typ: "Blood panel",
        status: "done",
        ergebnisse: { HB: "13.2", Leuko: "5.4", CRP: "0.4" },
        bemerkung: "All results within normal range",
        labor: LABOR_LISTE[0]
      }),
      new LabResult({
        id: 2,
        patientId: patientStore.patients[1]?.id, // Tom Meier
        datum: dayjs().subtract(1, "day"),
        typ: "Urine",
        status: "in progress",
        ergebnisse: {},
        bemerkung: "",
        labor: LABOR_LISTE[1]
      }),
      new LabResult({
        id: 3,
        patientId: patientStore.patients[2]?.id, // Mia Fischer
        datum: dayjs(),
        typ: "Blood sugar",
        status: "done",
        ergebnisse: { Glukose: "110 mg/dl" },
        bemerkung: "Slightly elevated, control recommended",
        labor: LABOR_LISTE[0]
      }),
      new LabResult({
        id: 4,
        patientId: patientStore.patients[4]?.id, // Jonas Becker
        datum: dayjs().subtract(3, "day"),
        typ: "Allergy test",
        status: "done",
        ergebnisse: { Pollen: "positiv", Hausstaub: "negativ" },
        bemerkung: "Pollen allergy confirmed",
        labor: LABOR_LISTE[2]
      })
    ];
  }

  // Get results for a patient
  getResultsByPatientId(patientId) {
    return this.labResults.filter(lr => lr.patientId === patientId);
  }

  addLabResult(labResultData) {
    const newResult = new LabResult(labResultData);
    this.labResults.push(newResult);
  }
}

const labResultStore = new LabResultStore();
export default labResultStore;