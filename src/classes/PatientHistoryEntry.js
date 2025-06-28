import { makeAutoObservable } from 'mobx';
import dayjs from "dayjs";

export class PatientHistoryEntry {
    constructor({ id, patientId, behandlungsDatum, behandlungsTyp, beschreibung = "", arzt = "", bemerkung = "" }) {
        this.id = id;
        this.patientId = patientId;
        this.behandlungsDatum = behandlungsDatum ? dayjs(behandlungsDatum) : dayjs();
        this.behandlungsTyp = behandlungsTyp;
        this.beschreibung = beschreibung;
        this.arzt = arzt;
        this.bemerkung = bemerkung;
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
        return new PatientHistoryEntry(json);
    }
}