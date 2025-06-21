import {Appointment} from "../classes/appointmentClass.js"
import dayjs from 'dayjs';


/** @type {Appointment[]} */
export const appointmentsData = [];

const patients = [
    { id: 1, name: 'Anna Müller' },
    { id: 2, name: 'Lukas Schmidt' },
    { id: 3, name: 'Fatima Alami' },
    { id: 3, name: 'Bahadir Sulukan' }
];


for(let i = 0; i < patients.length; i += 1)
{
    appointmentsData.push(
        new Appointment({
            date: dayjs(), // today
            patient: patients[i],
            checkedIn: false,
            description: 'Kontrolluntersuchung'
        }))

}

