import React from 'react';
import './appointments.css'
import {AppointmentList} from "../components/appointmentList.jsx";

export function Appointments()
{
    return(
        <div style={{display:"flex", flexDirection:"row",justifyContent:"flex-start",width:'100%',height:'100%'}}>
            <div className={"containerList"} style={{display:'flex',flex:4,}}>
            <AppointmentList/>
            </div>
            <div className={"containerList"} style={{display:'flex',flex:2.5}}>


            </div>
            <div className={"containerList"} style={{display:'flex',flex:2}}>


            </div>


        </div>


    );
}


