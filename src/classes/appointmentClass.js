import dayjs from 'dayjs';
import { makeAutoObservable } from 'mobx';
export  class Appointment {

    constructor({ date, patient, checkedIn = false,checkedInAt = null, description = '' ,id}) {
        this.date = dayjs(date);             // Will be a dayjs object
        this.patient = patient;
        this.checkedIn = checkedIn;
        this.description = description;
        this.checkedInAt = checkedInAt; // New property
        this.id = id;
        makeAutoObservable(this);
    }
    toggleCheckIn() {
        this.checkedIn = !this.checkedIn;
        this.checkedInAt = this.checkedIn ? dayjs() : null;
    }

    getFormattedDate(format = 'YYYY-MM-DD') {
        return this.date.format(format);
    }



    toJSON() {
        return {
            id: this.id,
            date: this.date.toISOString(),
            patient: this.patient,
            checkedIn: this.checkedIn,
            checkedInAt: this.checkedInAt,
            description: this.description
        };
    }

    static fromJSON(json) {
        return new Appointment({
            id: json.id,
            date: json.date,
            patient: json.patient,
            checkedIn: json.checkedIn,
            checkedInAt: json.checkedInAt,
            description: json.description
        });
    }
}