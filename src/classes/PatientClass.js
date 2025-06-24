import { makeAutoObservable } from 'mobx';
import dayjs from "dayjs";

export class Patient {
    constructor({ vorname, nachname, versicherungsNummer, geburtsdatum, id, krankheiten, naechsterTermin, terminZeit, art, laborErgebnis = null }) {
        this.vorname = vorname;
        this.nachname = nachname;
        this.versicherungsNummer = versicherungsNummer;
        this.geburtsdatum = geburtsdatum; // erwartet ein dayjs-Objekt
        this.id = id;
        this.krankheiten = krankheiten || [];
        this.naechsterTermin = naechsterTermin;
        this.terminZeit = terminZeit; // <-- hinzugefügt
        this.art = art; // <-- hinzugefügt
        this.laborErgebnis = laborErgebnis; // LabResult-Objekt oder null

        makeAutoObservable(this);
    }

    toJSON() {
        return {
            vorname: this.vorname,
            nachname: this.nachname,
            versicherungsNummer: this.versicherungsNummer,
            geburtsdatum: this.geburtsdatum.toISOString(),
            id: this.id,
            krankheiten: this.krankheiten,
            naechsterTermin: this.naechsterTermin ? this.naechsterTermin.toISOString() : null,
            terminZeit: this.terminZeit, // <-- hinzugefügt
            art: this.art, // <-- hinzugefügt
            laborErgebnis: this.laborErgebnis ? this.laborErgebnis.toJSON() : null
        };
    }

    static fromJSON(json) {
        return new Patient({
            vorname: json.vorname,
            nachname: json.nachname,
            versicherungsNummer: json.versicherungsNummer,
            geburtsdatum: dayjs(json.geburtsdatum),
            id: json.id,
            krankheiten: json.krankheiten,
            naechsterTermin: json.naechsterTermin ? dayjs(json.naechsterTermin) : null,
            terminZeit: json.terminZeit, // <-- hinzugefügt
            art: json.art, // <-- hinzugefügt
            laborErgebnis: json.laborErgebnis ? LabResult.fromJSON(json.laborErgebnis) : null
        });
    }
}