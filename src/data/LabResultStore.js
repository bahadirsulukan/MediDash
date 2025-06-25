import { makeAutoObservable } from "mobx";
import { LabResult } from "../classes/LabResultClass";
import patientStore from "./PatientStore";
import dayjs from "dayjs";

// Beispiel-Liste möglicher Labore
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

    // Beispiel-Laborergebnisse für einige Patienten
    this.labResults = [
      new LabResult({
        id: 1,
        patientId: patientStore.patients[0]?.id, // Lena Schmidt
        datum: dayjs().subtract(2, "day"),
        typ: "Blutbild",
        status: "fertig",
        ergebnisse: { HB: "13.2", Leuko: "5.4", CRP: "0.4" },
        bemerkung: "Alles im Normbereich",
        labor: LABOR_LISTE[0] // z.B. "Labor Berlin"
      }),
      new LabResult({
        id: 2,
        patientId: patientStore.patients[1]?.id, // Tom Meier
        datum: dayjs().subtract(1, "day"),
        typ: "Urin",
        status: "in Bearbeitung",
        ergebnisse: {},
        bemerkung: "",
        labor: LABOR_LISTE[1]
      }),
      new LabResult({
        id: 3,
        patientId: patientStore.patients[2]?.id, // Mia Fischer
        datum: dayjs(),
        typ: "Blutzucker",
        status: "fertig",
        ergebnisse: { Glukose: "110 mg/dl" },
        bemerkung: "Leicht erhöht, Kontrolle empfohlen",
        labor: LABOR_LISTE[0]
      }),
      new LabResult({
        id: 4,
        patientId: patientStore.patients[4]?.id, // Jonas Becker
        datum: dayjs().subtract(3, "day"),
        typ: "Allergietest",
        status: "fertig",
        ergebnisse: { Pollen: "positiv", Hausstaub: "negativ" },
        bemerkung: "Pollenallergie bestätigt",
        labor: LABOR_LISTE[2]
      })
    ];
  }

  // Ergebnisse für einen Patienten abrufen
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