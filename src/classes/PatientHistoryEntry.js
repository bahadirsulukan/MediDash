import { makeAutoObservable } from 'mobx';
import dayjs from "dayjs";

export class PatientHistoryEntry {
    constructor({ id, patientId, behandlungsDatum, behandlungsTyp, beschreibung = "", arzt = "", bemerkung = "" }) {
        this.id = id; // Unique ID for this history entry
        this.patientId = patientId; // Reference to the patient
        this.behandlungsDatum = behandlungsDatum ? dayjs(behandlungsDatum) : dayjs(); // Date of treatment
        this.behandlungsTyp = behandlungsTyp; // e.g. "Untersuchung", "Operation", "Impfung", etc.
        this.beschreibung = beschreibung; // Details about the treatment
        this.arzt = arzt; // Doctor's name (optional)
        this.bemerkung = bemerkung; // Additional notes (optional)

        makeAutoObservable(this);
    }

    toJSON() {
        return {
            id: this.id,
            patientId: this.patientId,
            behandlungsDatum: this.behandlungsDatum.toISOString(),
            behandlungsTyp: this.behandlungsTyp,
            beschreibung: this.beschreibung,
            arzt: this.arzt,
            bemerkung: this.bemerkung
        };
    }

    static fromJSON(json) {
        return new PatientHistoryEntry({
            id: json.id,
            patientId: json.patientId,
            behandlungsDatum: json.behandlungsDatum,
            behandlungsTyp: json.behandlungsTyp,
            beschreibung: json.beschreibung,
            arzt: json.arzt,
            bemerkung: json.bemerkung
        });
    }
}