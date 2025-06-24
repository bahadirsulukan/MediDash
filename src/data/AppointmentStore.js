import { makeAutoObservable } from 'mobx';
import { Appointment } from '../classes/appointmentClass.js';
import { LabResult } from '../classes/LabResultClass.js'; // Importiere die Laborergebnis-Klasse
import dayjs from 'dayjs';

class AppointmentStore {
    appointments = [];

    constructor() {
        makeAutoObservable(this);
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
                art: 'Kontrolle',
                laborErgebnis: new LabResult({
                    id: 101,
                    patientId: 1,
                    datum: dayjs().subtract(2, 'day'),
                    typ: 'Blutbild',
                    status: 'fertig',
                    ergebnisse: { HB: '13.2', Leuko: '5.4', CRP: '0.3' },
                    bemerkung: 'Alle Werte im Normbereich'
                })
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
                art: 'Impfung',
                laborErgebnis: new LabResult({
                    id: 102,
                    patientId: 2,
                    datum: dayjs().subtract(1, 'day'),
                    typ: 'Urin',
                    status: 'in Bearbeitung',
                    ergebnisse: {},
                    bemerkung: 'Ergebnis folgt'
                })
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
                art: 'OP-Vorbereitung',
                laborErgebnis: null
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
                art: 'Beratung',
                laborErgebnis: null
            }
        ].map(p => ({
            ...p,
            laborStatus: p.laborErgebnis
                ? (p.laborErgebnis.status === 'fertig' ? 'fertig' : 'in Bearbeitung')
                : 'nicht vorhanden'
        }));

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
                    art: patient.art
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