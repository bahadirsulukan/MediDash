import dayjs from 'dayjs';
import { makeAutoObservable } from 'mobx';
export class Appointment {
    /**
     * @param {Object} options
     * @param {dayjs.Dayjs | string | Date} options.date - date (as dayjs, string, or Date)
     * @param {Object} options.patient - e.g. { id: 1, name: "John Doe" }
     * @param {boolean} [options.checkedIn=false]
     * @param {string} [options.description='']
     */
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
            date: this.date.toISOString(),
            patient: this.patient,
            checkedIn: this.checkedIn,
            description: this.description
        };
    }


    static fromJSON(json) {
        return new Appointment({
            date: dayjs(json.date),
            patient: json.patient,
            checkedIn: json.checkedIn,
            description: json.description
        });
    }
}