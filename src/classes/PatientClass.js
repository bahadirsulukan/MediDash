import { makeAutoObservable } from 'mobx';
import dayjs from "dayjs";

export class Patient {
    constructor({ vorname, nachname, versicherungsNummer, geburtsdatum, id, krankheiten, naechsterTermin }) {
        this.vorname = vorname;
        this.nachname = nachname;
        this.versicherungsNummer = versicherungsNummer;
        this.geburtsdatum = geburtsdatum; // erwartet ein dayjs-Objekt
        this.id = id;
        this.krankheiten = krankheiten || []; // falls keine Krankheiten übergeben werden
        this.naechsterTermin = naechsterTermin; // <-- Diese Zeile hinzufügen!

        makeAutoObservable(this);
    }

    toJSON() {
        return {
            vorname: this.vorname,
            nachname: this.nachname,
            versicherungsNummer: this.versicherungsNummer,
            geburtsdatum: this.geburtsdatum.toISOString(),
            id: this.id,
            krankheiten: this.krankheiten
        };
    }

    static fromJSON(json) {
        return new Patient({
            vorname: json.vorname,
            nachname: json.nachname,
            versicherungsNummer: json.versicherungsNummer,
            geburtsdatum: dayjs(json.geburtsdatum),
            id: json.id,
            krankheiten: json.krankheiten
        });
    }
}