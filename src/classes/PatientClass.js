import { makeAutoObservable } from 'mobx';
import dayjs from "dayjs";

export class Patient {
    constructor({ vorname, nachname, versicherungsNummer, geburtsdatum, id, krankehiten }) {
        this.vorname = vorname;
        this.nachname = nachname;
        this.versicherungsNummer = versicherungsNummer;
        this.geburtsdatum = geburtsdatum; // erwartet ein dayjs-Objekt
        this.id = id;
        this.krankehiten = krankehiten || []; // falls keine Krankheiten übergeben werden

        makeAutoObservable(this);
    }

    toJSON() {
        return {
            vorname: this.vorname,
            nachname: this.nachname,
            versicherungsNummer: this.versicherungsNummer,
            geburtsdatum: this.geburtsdatum.toISOString(),
            id: this.id,
            krankehiten: this.krankehiten
        };
    }

    static fromJSON(json) {
        return new Patient({
            vorname: json.vorname,
            nachname: json.nachname,
            versicherungsNummer: json.versicherungsNummer,
            geburtsdatum: dayjs(json.geburtsdatum),
            id: json.id,
            krankehiten: json.krankehiten
        });
    }
}