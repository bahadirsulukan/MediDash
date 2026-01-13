import { makeAutoObservable } from 'mobx';
import dayjs from "dayjs";

export class LabResult {
    constructor({ id, patientId, datum, typ, status, ergebnisse, bemerkung, labor }) {
        this.id = id; // unique lab result id
        this.patientId = patientId; // patient id
        this.datum = datum ? dayjs(datum) : dayjs(); // sample/result date
        this.typ = typ; // e.g. "Blood panel", "Urine"
        this.status = status || "in progress"; // e.g. "in progress", "done"
        this.ergebnisse = ergebnisse || {}; // result values
        this.bemerkung = bemerkung || ""; // free text note
        this.labor = labor || ""; // lab name

        // derived status shortcut
        this.laborStatus = this.status === "done"
            ? "done"
            : (this.status === "in progress" ? "in progress" : "unknown");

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