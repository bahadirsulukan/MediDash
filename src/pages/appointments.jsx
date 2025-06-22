import React, {useState} from 'react';
import './appointments.css'
import {AppointmentList} from "../components/appointmentList.jsx";
import {AppointmentListOfCheckedIn} from "../components/appointmentListOfCheckedIn.jsx";
import {AppointmentListOfNotAttended} from "../components/AppointmentListOfNotAttended.jsx";
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { observer } from 'mobx-react-lite';

export const Appointments = observer(()=>

    {
        const [date,setDate] = useState(null);

        return(
            <div style={{display:"flex", flexDirection:"row",justifyContent:"flex-start",width:'100%',height:'100%'}}>
                <div className={"containerList"} style={{display: 'flex', flex: 4,flexDirection:"column"}}>
                    <div className={"headerList"}>
                        <h2 style={{marginBottom:0}}>Termine Heute</h2>
                        <p style={{fontSize:12}}>{date?.format("dddd, D MMMM YYYY")}</p>
                    </div>
                    <AppointmentList/>
                </div>
                <div className={"containerList"} style={{display: 'flex', flex: 2.5, flexDirection: "column"}}>
                    <div className={"headerList"} style={{fontSize: 17}}>
                        <h2 style={{marginBottom:0}}>Eingecheckte Personen</h2>
                        <p style={{fontSize: 12}}>{date?.format("dddd, D MMMM YYYY")}</p>
                    </div>
                    <AppointmentListOfCheckedIn/>

                </div>
                <div className={"containerListTransparent"} style={{display: 'flex', flex: 2, flexDirection: "column"}}>
                    <div style={{marginBottom: 10, display: "flex", flexDirection: "column", padding: 5,}}>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DatePicker

                                label="Datum auswählen"
                                onChange={(newValue) => {
                                    setDate(newValue);
                                    console.log("Selected day:", newValue?.format("YYYY-MM-DD")); // 👈 Access the selected day
                                }}
                                slotProps={{

                                }}


                            />
                        </LocalizationProvider>
                    </div>
                    <div className={"containerOfDatePicker"} style={{flex: 2}}>
                        <div className={"headerList"} style={{fontSize: 17}}>
                            <h2 style={{marginBottom:0}}>Nicht Erschienen</h2>
                            <p style={{fontSize: 12}}>{date?.format("dddd, D MMMM YYYY")}</p>
                        </div>
                        <AppointmentListOfNotAttended/>
                    </div>

                </div>


            </div>


        );
    }


)

