import dayjs from 'dayjs';

export class Appointment {
    /**
     * @param {Object} options
     * @param {dayjs.Dayjs | string | Date} options.date - date (as dayjs, string, or Date)
     * @param {Object} options.patient - e.g. { id: 1, name: "John Doe" }
     * @param {boolean} [options.checkedIn=false]
     * @param {string} [options.description='']
     */
    constructor({ date, patient, checkedIn = false, description = '' }) {
        this.date = dayjs(date);             // Will be a dayjs object
        this.patient = patient;
        this.checkedIn = checkedIn;
        this.description = description;
    }

    getFormattedDate(format = 'YYYY-MM-DD') {
        return this.date.format(format);
    }

    toggleCheckIn() {
        this.checkedIn = !this.checkedIn;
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