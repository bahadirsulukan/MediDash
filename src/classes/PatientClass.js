import { makeAutoObservable } from 'mobx';
import dayjs from "dayjs";
import {Appointment} from "./appointmentClass.js"

export class Patient {
    constructor({ vorname, nachname, versicherungsNummer, geburtsdatum, id, krankheiten = [], termine = [], krankheitBeschreibungen = []}) {
        this.vorname = vorname;
        this.nachname = nachname;
        this.versicherungsNummer = versicherungsNummer;
        this.geburtsdatum = geburtsdatum;
        this.id = id;
        this.krankheiten = krankheiten;
        this.termine = termine.map(t => t instanceof Appointment ? t : Appointment.fromJSON(t));
        this.krankheitBeschreibungen = krankheitBeschreibungen; 
        makeAutoObservable(this);
    }

    addTermin(termin) {
        this.termine.push(termin);
        this.sortiereTermine();
    }

    removeTermin(terminId) {
        this.termine = this.termine.filter(t => t.id !== terminId);
    }

    sortiereTermine() {
        this.termine.sort((a, b) => a.date.valueOf() - b.date.valueOf());
    }

    get naechsterTermin() {
        const jetzt = dayjs();
        return this.termine.find(t => t.date.isAfter(jetzt));
    }

    get letzterTermin() {
        const now = dayjs();
        const past = this.termine.filter((t) => t.date.isBefore(now));
        return past.sort((a, b) => b.date.diff(a.date))[0];
    }

    get terminZeit() {
        const termin = this.naechsterTermin;
        return termin ? termin.getFormattedDate('HH:mm') : null;
    }

    toJSON() {
        return {
            vorname: this.vorname,
            nachname: this.nachname,
            versicherungsNummer: this.versicherungsNummer,
            geburtsdatum: this.geburtsdatum,
            id: this.id,
            krankheiten: this.krankheiten,
            termine: this.termine.map(t => t.toJSON())
        };
    }

    static fromJSON(json) {
        return new Patient(json);
    }
}