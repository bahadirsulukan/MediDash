import { makeAutoObservable } from 'mobx';
import dayjs from "dayjs";

export class LabResult {
    constructor({ id, patientId, datum, typ, status, ergebnisse, bemerkung, labor }) {
        this.id = id; // Eindeutige ID des Laborergebnisses
        this.patientId = patientId; // Patienten-ID
        this.datum = datum ? dayjs(datum) : dayjs(); // Datum der Probe/Ergebnis
        this.typ = typ; // z.B. "Blutbild", "Urin", etc.
        this.status = status || "in Bearbeitung"; // z.B. "in Bearbeitung", "fertig"
        this.ergebnisse = ergebnisse || {}; // z.B. { HB: "13.2", Leuko: "5.4" }
        this.bemerkung = bemerkung || ""; // Freitext/Bemerkung
        this.labor = labor || ""; // <-- NEU: Laborname

        // Zusatzattribute für Status
        this.laborStatus = this.status === "fertig"
            ? "fertig"
            : (this.status === "in Bearbeitung" ? "in Bearbeitung" : "unbekannt");

        makeAutoObservable(this);
    }

    toJSON() {
        return {
            id: this.id,
            patientId: this.patientId,
            datum: this.datum.toISOString(),
            typ: this.typ,
            status: this.status,
            ergebnisse: this.ergebnisse,
            bemerkung: this.bemerkung,
            labor: this.labor, // <-- NEU
            laborStatus: this.laborStatus
        };
    }

    static fromJSON(json) {
        return new LabResult({
            id: json.id,
            patientId: json.patientId,
            datum: json.datum,
            typ: json.typ,
            status: json.status,
            ergebnisse: json.ergebnisse,
            bemerkung: json.bemerkung,
            labor: json.labor // <-- NEU
        });
    }
}