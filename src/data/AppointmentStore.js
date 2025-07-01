import { makeAutoObservable } from 'mobx';
import { Appointment } from '../classes/appointmentClass.js';
import dayjs from 'dayjs';
import patientStore from './PatientStore';
class AppointmentStore {
    appointments = [];
    selectedDate = new dayjs();
    selectedAppointmentId = null;
    constructor() {
        makeAutoObservable(this); // Automatically makes properties observable and methods actions
        this.loadInitialAppointments();
    }

    loadInitialAppointments() {

        patientStore.patients.forEach((patient, index) => {
            const appoint = new Appointment({
                date: index === 3
                    ? dayjs().subtract(20, 'minute').add(1, 'day')  // overdue only for index 4
                    : dayjs().add(index * 10, 'minute').add(1, 'day'),
                patient,
                checkedIn: false,
                description: 'Kontrolluntersuchung',
                id: index+100,
            });

            patient.addTermin(appoint);
            this.appointments.push(appoint);
        });


        patientStore.patients.forEach((patient, index) => {
            const appoint = new Appointment({
                date: index === 3
                    ? dayjs().subtract(20, 'minute')  // overdue only for index 3
                    : dayjs().add(index * 10, 'minute'),
                patient,
                checkedIn: false,
                description: 'Kontrolluntersuchung',
                id: index,
            });

            patient.addTermin(appoint);
            this.appointments.push(appoint);
        });




    }
    setSelectedAppointment(id) {
        this.selectedAppointmentId = id;
    }

    isSelected(id) {
        return this.selectedAppointmentId === id;
    }
    get overdueAppointments() {

        return this.appointments.filter(appt => {
            let time = new dayjs();
            const isToday = appt.date.isSame(this.selectedDate, 'day');
            const isOverdue = time.diff(appt.date, 'minute') > 15;
            return isToday && isOverdue && !appt.checkedIn;
        }).sort((a, b) => a.date.valueOf() - b.date.valueOf());
    }

    get overdueButCheckedInAppointments() {

        return this.appointments.filter(appt => {
            const isToday = appt.date.isSame(this.selectedDate, 'day');
            const isOverdue = this.selectedDate.diff(appt.date, 'minute') > 15;
            const checkedInAfterOverdue = appt.checkedInAt && appt.checkedInAt.isAfter(appt.date.add(15, 'minute'));
            return isToday && isOverdue && appt.checkedIn && checkedInAfterOverdue;
        }).sort((a, b) => a.date.valueOf() - b.date.valueOf());;
    }
    get notCheckedInAppointments() {

        return this.appointments.filter(appt => {
            let time = new dayjs();
            const isToday = appt.date.isSame(this.selectedDate, 'day');
            const notOverdue = time.diff(appt.date, 'minute') <= 15;
            return isToday && !appt.checkedIn && notOverdue;
        }).sort((a, b) => a.date.valueOf() - b.date.valueOf());
    }
    get CheckedInAppointments() {
        return this.appointments.filter(appt => {
            const isToday = appt.date.isSame(this.selectedDate, 'day');
            return appt.checkedIn && isToday;


        }).sort((b,a) => a.checkedInAt.valueOf() - b.checkedInAt.valueOf());
    }
    checkIn(id) {
        const appt = this.appointments.find(a => a.id === id);
        if (appt)  appt.toggleCheckIn(); // flip true/false
    }

    addAppointment(apptData) {
        const newApptTime = dayjs(apptData.date)

        const conflict = this.appointments.some(existing => {
            const existingTime = dayjs(existing.date)
            const diffInMinutes = existingTime.diff(newApptTime, 'minute')

            return (
                (diffInMinutes >= 0 && diffInMinutes <= 29) ||
                (diffInMinutes < 0 && Math.abs(diffInMinutes) <= 29)
            )
        })

        if (conflict) {
            return false
        }

        let appoi = new Appointment(apptData)
        this.appointments.push(appoi)
        appoi.patient.addTermin(appoi)
        return true
    }
    deleteAppointment(id) {
        this.appointments = this.appointments.filter(appt => appt.id !== id);
    }
}

export const appointmentStore = new AppointmentStore();