import React from 'react';
import './appointments.css'
import {AppointmentList} from "../components/appointmentList.jsx";
import {AppointmentListOfCheckedIn} from "../components/appointmentListOfCheckedIn.jsx";
import {AppointmentListOfNotAttended} from "../components/AppointmentListOfNotAttended.jsx";
import { DesktopDatePicker } from '@mui/x-date-pickers/DesktopDatePicker';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

export function Appointments()
{
    return(
        <div style={{display:"flex", flexDirection:"row",justifyContent:"flex-start",width:'100%',height:'100%'}}>
            <div className={"containerList"} style={{display:'flex',flex:4,}}>
            <AppointmentList/>
            </div>
            <div className={"containerList"} style={{display:'flex',flex:2.5}}>

                <AppointmentListOfCheckedIn/>

            </div>
            <div className={"containerListTransparent"} style={{display: 'flex', flex: 2, flexDirection: "column"}}>
                <div  style={{marginBottom: 10,display:"flex",flexDirection:"column"}}>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DatePicker
                            label="Helper text example"
                            slotProps={{
                                textField: {
                                    helperText: 'MM/DD/YYYY',
                                },
                            }}
                        />
                    </LocalizationProvider>
                </div>
                <div className={"containerOfDatePicker"} style={{flex:2,overflow:"auto"}}>
                    <AppointmentListOfNotAttended/>
                </div>

            </div>


        </div>


    );
}


