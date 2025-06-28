import { makeAutoObservable } from "mobx";
import {Patient} from "../classes/PatientClass.js";
import dayjs from "dayjs";

class PatientStore {
    patients = [];

    constructor() {
        makeAutoObservable(this);

        this.patients = [
            new Patient({
                vorname: "Lena",
                nachname: "Schmidt",
                versicherungsNummer: "A123456",
                geburtsdatum: dayjs("1985-03-12"),
                id: 1,
                krankheiten: ["Bluthochdruck"],
                //Termine Hinzufügen könnt ihr auch durch eine Methode in patient

            }),
            new Patient({
                vorname: "Tom",
                nachname: "Meier",
                versicherungsNummer: "B654321",
                geburtsdatum: dayjs("1992-07-25"),
                id: 2,
                krankheiten: [],
                //Termine Hinzufügen könnt ihr auch durch eine Methode in patient

            }),
            new Patient({
                vorname: "Mia",
                nachname: "Fischer",
                versicherungsNummer: "C111222",
                geburtsdatum: dayjs("1978-11-03"),
                id: 3,
                krankheiten: ["Diabetes Typ 2"],
                //Termine Hinzufügen könnt ihr auch durch eine Methode in patient

            }),
            new Patient({
                vorname: "Bahadir",
                nachname: "Sulukan",
                versicherungsNummer: "D7678896",
                geburtsdatum: dayjs("2000-09-09"),
                id: 4,
                krankheiten: [],
                //Termine Hinzufügen könnt ihr auch durch eine Methode in patient
            }),
            new Patient({
                vorname: "Jonas",
                nachname: "Becker",
                versicherungsNummer: "F333444",
                geburtsdatum: dayjs("2000-01-15"),
                id: 5,
                krankheiten: ["Asthma", "Heuschnupfen"],
                //Termine Hinzufügen könnt ihr auch durch eine Methode in patient
            }),
            new Patient({
                vorname: "Abdelhafid",
                nachname: "Mrhailaf",
                versicherungsNummer: "G767888",
                geburtsdatum: dayjs("2000-09-09"),
                id: 6,
                krankheiten: [],
                //Termine Hinzufügen könnt ihr auch durch eine Methode in patient
            }),
            new Patient({
                vorname: "Karl",
                nachname: "Muster",
                versicherungsNummer: "H999999",
                geburtsdatum: dayjs("1980-05-10"),
                id: 7,
                krankheiten: ["Migräne"],
                //Termine Hinzufügen könnt ihr auch durch eine Methode in patient
            })
        ];
    }

    // Einen Patienten hinzufügen
    addPatient(patientData) {
        const patient = new Patient(patientData);
        this.patients.push(patient);
    }

    // Patienten per ID entfernen
    removePatient(id) {
        this.patients = this.patients.filter(p => p.id !== id);
    }


    loadFromJSON(jsonArray) {
        this.patients = jsonArray.map(json => Patient.fromJSON(json));
    }

    // Ein Patient anhand der ID finden
    getPatientById(id) {
        return this.patients.find(p => p.id === id);
    }
    getPatientByVersicherungsId(id) {
        return this.patients.find(p => p.versicherungsNummer === id);
    }
    getAllVersicherungIds()
    {
        return this.patients
            .filter(p => p.versicherungsNummer)
            .map(p => p.versicherungsNummer +" (" + p.vorname+" "+ p.nachname+")");
    }
    getAllVersicherungIdsVornameNachname()
    {
        return this.patients
            .filter(p => p.versicherungsNummer)
            .map(p => ({
                versicherungsNummer: p.versicherungsNummer,
                vorname: p.vorname,
                nachname: p.nachname
            }));
    }


}

const patientStore = new PatientStore();
export default patientStore;