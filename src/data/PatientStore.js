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
                terminZeit: "09:00",
                naechsterTermin: dayjs(`${dayjs().format("YYYY-MM-DD")} 09:00`)
            }),
            new Patient({
                vorname: "Tom",
                nachname: "Meier",
                versicherungsNummer: "B654321",
                geburtsdatum: dayjs("1992-07-25"),
                id: 2,
                krankheiten: [],
                terminZeit: "10:30",
                naechsterTermin: dayjs(`${dayjs().add(1, "day").format("YYYY-MM-DD")} 10:30`)
            }),
            new Patient({
                vorname: "Mia",
                nachname: "Fischer",
                versicherungsNummer: "C111222",
                geburtsdatum: dayjs("1978-11-03"),
                id: 3,
                krankheiten: ["Diabetes Typ 2"],
                terminZeit: "11:15",
                naechsterTermin: dayjs(`${dayjs().format("YYYY-MM-DD")} 11:15`)
            }),
            new Patient({
                vorname: "Jonas",
                nachname: "Becker",
                versicherungsNummer: "D333444",
                geburtsdatum: dayjs("2000-01-15"),
                id: 4,
                krankheiten: ["Asthma", "Heuschnupfen"],
                terminZeit: "14:00",
                naechsterTermin: dayjs(`${dayjs().add(2, "day").format("YYYY-MM-DD")} 14:00`)
            }),
            new Patient({
                vorname: "Emma",
                nachname: "Wagner",
                versicherungsNummer: "E555666",
                geburtsdatum: dayjs("1999-06-22"),
                id: 5,
                krankheiten: [],
                terminZeit: "15:30",
                naechsterTermin: dayjs(`${dayjs().format("YYYY-MM-DD")} 15:30`)
            }),
            new Patient({
                vorname: "Felix",
                nachname: "Neumann",
                versicherungsNummer: "F777888",
                geburtsdatum: dayjs("1968-09-09"),
                id: 6,
                krankheiten: ["Arthrose"],
                terminZeit: "16:45",
                naechsterTermin: dayjs(`${dayjs().add(1, "day").format("YYYY-MM-DD")} 16:45`)
            }),
            new Patient({
                vorname: "Abdelhafid",
                nachname: "Mrhailaf",
                versicherungsNummer: "F767888",
                geburtsdatum: dayjs("2000-09-09"),
                id: 7,
                krankheiten: [],
                terminZeit: "17:00",
                naechsterTermin: dayjs(`${dayjs().format("YYYY-MM-DD")} 17:00`)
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

    // Alle Patienten, die heute Geburtstag haben
    get patientsWithBirthdayToday() {
        const today = dayjs();
        return this.patients.filter(p =>
            p.geburtsdatum.date() === today.date() &&
            p.geburtsdatum.month() === today.month()
        );
    }
}

const patientStore = new PatientStore();
export default patientStore;