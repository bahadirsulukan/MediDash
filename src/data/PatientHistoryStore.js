import { makeAutoObservable } from "mobx";
import { PatientHistoryEntry } from "../classes/PatientHistoryEntry";
import dayjs from "dayjs";
import patientStore from "./PatientStore";
import { appointmentStore } from "./AppointmentStore"; // <-- import the appointment store
import { Appointment } from "../classes/appointmentClass"; // Importiere die Appointment-Klasse

class PatientHistoryStore {
    historyEntries = [];

    constructor() {
        makeAutoObservable(this);

        // Example: Add history for patients with past appointments (static examples)
        this.historyEntries = [
            new PatientHistoryEntry({
                id: 1,
                patientId: 1, // Lena Schmidt
                behandlungsDatum: dayjs().subtract(10, "day"),
                behandlungsTyp: "Untersuchung",
                beschreibung: "Allgemeine Kontrolluntersuchung",
                arzt: "Dr. Müller",
                bemerkung: "Alles in Ordnung"
            }),
            new PatientHistoryEntry({
                id: 2,
                patientId: 1, // Lena Schmidt - another appointment
                behandlungsDatum: dayjs().subtract(20, "day"),
                behandlungsTyp: "Impfung",
                beschreibung: "COVID-19 Impfung",
                arzt: "Dr. Schmidt",
                bemerkung: ""
            }),
            new PatientHistoryEntry({
                id: 4,
                patientId: 2, // Tom Meier
                behandlungsDatum: dayjs().subtract(5, "day"),
                behandlungsTyp: "Impfung",
                beschreibung: "Grippeimpfung",
                arzt: "Dr. Schmidt",
                bemerkung: ""
            }),
            new PatientHistoryEntry({
                id: 5,
                patientId: 3, // Mia Fischer
                behandlungsDatum: dayjs().subtract(2, "day"),
                behandlungsTyp: "Blutuntersuchung",
                beschreibung: "Routine-Blutbild",
                arzt: "Dr. Müller",
                bemerkung: "Leicht erhöhter Blutzucker"
            })
        ];

        // Dynamically add history entries for all past appointments
        let nextId = this.historyEntries.length + 1;
        const today = dayjs();

        appointmentStore.appointments.forEach(appt => {
            if (appt.date.isBefore(today, "day")) {
                this.historyEntries.push(
                    new PatientHistoryEntry({
                        id: nextId++,
                        patientId: appt.patient.id,
                        behandlungsDatum: appt.date,
                        behandlungsTyp: "Arzttermin",
                        beschreibung: appt.description || "Vergangener Termin",
                        arzt: "Dr. Müller", 
                        bemerkung: ""
                    })
                );
            }
        });

        // Add a Termin for each history entry to the corresponding patient
        this.historyEntries.forEach(entry => {
            const patient = patientStore.patients.find(p => p.id === entry.patientId);
            if (patient) {
                // Check if a termin with this date already exists
                const exists = patient.termine.some(t => dayjs(t.date).isSame(entry.behandlungsDatum, "minute"));
                if (!exists) {
                    const appoint = new Appointment({
                        date: entry.behandlungsDatum,
                        patient: patient,
                        checkedIn: true,
                        description: entry.beschreibung,
                        id: `history-${entry.id}`,
                    });
                    patient.addTermin(appoint);
                }
            }
        });
    }

    getHistoryByPatientId(patientId) {
        return this.historyEntries.filter(entry => entry.patientId === patientId);
    }

    addHistoryEntry(entryData) {
        const entry = new PatientHistoryEntry(entryData);
        this.historyEntries.push(entry);
    }

    
    getAllPastAppointmentsByPatient() {
        const today = dayjs();
        return patientStore.patients.map(patient => ({
            patientId: patient.id,
            termine: appointmentStore.appointments.filter(
                appt =>
                    appt.patient.id === patient.id &&
                    appt.date.isBefore(today, "minute") &&
                    appt.checkedIn === true
            )
        }));
    }

    getPastCheckedInAppointmentsByPatientId(patientId) {
        const all = this.getAllPastAppointmentsByPatient();
        const found = all.find(entry => entry.patientId === patientId);
        return found ? found.termine : [];
    }
}

const patientHistoryStore = new PatientHistoryStore();
export default patientHistoryStore;