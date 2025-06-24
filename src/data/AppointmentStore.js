import { makeAutoObservable } from 'mobx';
import { Appointment } from '../classes/appointmentClass.js';
import dayjs from 'dayjs';
import patientStore from './patientStore';
class AppointmentStore {
    appointments = [];

    constructor() {
        makeAutoObservable(this); // Automatically makes properties observable and methods actions
        this.loadInitialAppointments();
    }

    loadInitialAppointments() {


        this.appointments = patientStore.patients.map((patient,index) => {
             const appoint=    new Appointment({
                    date: index === 3
                        ? dayjs().subtract(20, 'minute')  // overdue only for index 4
                        : dayjs().add(index * 10, 'minute'),
                    patient,
                    checkedIn: false,
                    description: 'Kontrolluntersuchung',
                    id: index,
                });
             patient.addTermin(appoint);
             return appoint;


            }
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
        let appoi = new Appointment(apptData);
        this.appointments.push(appoi);
        appoi.patient.addTermin(appoi);

    }
    deleteAppointment(id) {
        this.appointments = this.appointments.filter(appt => appt.id !== id);
    }
}

export const appointmentStore = new AppointmentStore();