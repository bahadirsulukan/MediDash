import { makeAutoObservable } from 'mobx';
import { Appointment } from '../classes/appointmentClass.js';
import dayjs from 'dayjs';

class AppointmentStore {
    appointments = [];

    constructor() {
        makeAutoObservable(this); // Automatically makes properties observable and methods actions
        this.loadInitialAppointments();
    }

    loadInitialAppointments() {
        const patients = [
            {
                id: 1,
                vorname: 'Anna',
                nachname: 'Müller',
                name: 'Anna Müller',
                versicherungsNummer: 'A123456',
                geburtsdatum: dayjs('1990-05-12'),
                krankheiten: ['Asthma'],
                naechsterTermin: dayjs().add(7, 'day'),
                terminZeit: '09:00',
                art: 'Kontrolle'
            },
            {
                id: 2,
                vorname: 'Lukas',
                nachname: 'Schmidt',
                name: 'Lukas Schmidt',
                versicherungsNummer: 'B654321',
                geburtsdatum: dayjs('1985-11-23'),
                krankheiten: ['Diabetes'],
                naechsterTermin: dayjs().add(14, 'day'),
                terminZeit: '10:30',
                art: 'Impfung'
            },
            {
                id: 3,
                vorname: 'Fatima',
                nachname: 'Alami',
                name: 'Fatima Alami',
                versicherungsNummer: 'C789012',
                geburtsdatum: dayjs('1978-03-17'),
                krankheiten: ['Bluthochdruck', 'Migräne'],
                naechsterTermin: dayjs().add(21, 'day'),
                terminZeit: '11:15',
                art: 'OP-Vorbereitung'
            },
            {
                id: 4,
                vorname: 'Bahadir',
                nachname: 'Sulukan',
                name: 'Bahadir Sulukan',
                versicherungsNummer: 'D345678',
                geburtsdatum: dayjs('1992-08-05'),
                krankheiten: [],
                naechsterTermin: dayjs().add(30, 'day'),
                terminZeit: '17:00',
                art: 'Beratung'
            }
        ];

        this.appointments = patients.map(
            (patient, index) =>
                new Appointment({
                    date: index === 3
                        ? dayjs().subtract(20, 'minute')
                        : dayjs().add(index * 10, 'minute'),
                    patient,
                    checkedIn: false,
                    description: 'Kontrolluntersuchung',
                    id: index,
                    art: patient.art // Art auch im Appointment speichern
                })
        );
    }
    get overdueAppointments() {
        const now = dayjs();
        return this.appointments.filter(appt => {
            const isToday = appt.date.isSame(now, 'day');
            const isOverdue = now.diff(appt.date, 'minute') > 15;
            return isToday && isOverdue && !appt.checkedIn;
        });
    }

    get overdueButCheckedInAppointments() {
        const now = dayjs();
        return this.appointments.filter(appt => {
            const isToday = appt.date.isSame(now, 'day');
            const isOverdue = now.diff(appt.date, 'minute') > 15;
            const checkedInAfterOverdue = appt.checkedInAt && appt.checkedInAt.isAfter(appt.date.add(15, 'minute'));
            return isToday && isOverdue && appt.checkedIn && checkedInAfterOverdue;
        });
    }
    get notCheckedInAppointments() {
        const now = dayjs();
        return this.appointments.filter(appt => {
            const isToday = appt.date.isSame(now, 'day');
            const notOverdue = now.diff(appt.date, 'minute') <= 15;
            return isToday && !appt.checkedIn && notOverdue;
        });
    }
    get CheckedInAppointments() {
        return this.appointments.filter(appt => appt.checkedIn);
    }
    checkIn(id) {
        const appt = this.appointments.find(a => a.id === id);
        if (appt)  appt.toggleCheckIn(); // flip true/false
    }

    addAppointment(apptData) {
        this.appointments.push(new Appointment(apptData));
    }
    deleteAppointment(id) {
        this.appointments = this.appointments.filter(appt => appt.id !== id);
    }
}

export const appointmentStore = new AppointmentStore();