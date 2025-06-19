import React from 'react';
import './appointments.css'
import {AppointmentList} from "../components/appointmentList.jsx";
import {AppointmentListOfCheckedIn} from "../components/appointmentListOfCheckedIn.jsx";
import {AppointmentListOfNotAttended} from "../components/AppointmentListOfNotAttended.jsx";
import { DesktopDatePicker } from '@mui/x-date-pickers/DesktopDatePicker';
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
                <div className={"containerList"} style={{flex:2,marginBottom:10}}>

                </div>
                <div className={"containerList"} style={{flex:2,overflow:"auto"}}>
                    <AppointmentListOfNotAttended/>
                </div>

            </div>


        </div>


    );
}


