import React, {useState} from 'react';
import './appointments.css'
import {AppointmentList} from "../components/appointmentList.jsx";
import {AppointmentListOfCheckedIn} from "../components/appointmentListOfCheckedIn.jsx";
import {AppointmentListOfNotAttended} from "../components/AppointmentListOfNotAttended.jsx";
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { observer } from 'mobx-react-lite';
import dayjs from "dayjs";
import {appointmentStore} from "../data/AppointmentStore.js";
import 'dayjs/locale/de';

import 'dayjs/locale/de';

export const Appointments = observer(()=>
    {
        dayjs.locale('de');
        const [date,setDate] = useState(new dayjs());

        return(
            <div style={{display:"flex", flexDirection:"row",justifyContent:"flex-start",width:'100%',height:'100%'}}>
                <div className={"containerList"} style={{display: 'flex', flex: 4,flexDirection:"column"}}>
                    <div className={"headerList"} style={{fontSize:18}}>
                        <h2>Termine von <p style={{  // light red background
                            color: '#c0392b',             // muted red text
                            fontWeight: '600',
                            padding: '3px 8px',
                            borderRadius: '6px',
                            fontFamily: 'sans-serif',display:"inline"}}>{dayjs(date)?.format("D MMMM YYYY")}</p> </h2>
                    </div>
                    <AppointmentList/>
                </div>
                <div className={"containerList"} style={{display: 'flex', flex: 2.5, flexDirection: "column"}}>
                    <div className={"headerList"} style={{fontSize: 14}}>
                        <h2 >Eingecheckte Personen</h2>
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
                                    appointmentStore.selectedDate=newValue;
                                }}
                                slotProps={{

                                }}


                            />
                        </LocalizationProvider>
                    </div>
                    <div className={"containerOfDatePicker"} style={{flex: 2}}>
                        <div className={"headerList"} style={{fontSize: 14}}>
                            <h2>Nicht Erschienen</h2>
                        </div>
                        <AppointmentListOfNotAttended/>
                    </div>

                </div>


            </div>


        );
    }


)

