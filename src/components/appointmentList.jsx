import React from 'react';
import Checkbox from '@mui/material/Checkbox';
import {appointmentStore} from "../data/AppointmentStore.js";
import { observer } from 'mobx-react-lite';

export const AppointmentList=observer(()=>{
    return (
    <div style={{width:'100%',height:'100%',  // or whatever fits your layout
        overflowY: 'auto',display:"flex", flexDirection:"column"}}>

        {appointmentStore.notCheckedInAppointments.map((item)=>{
            return(<Appointment prop={item}/>)
        })}
    </div>
)
})



export const Appointment = observer(({ prop }) => {
    const handleCheck = () => {
        appointmentStore.checkIn(prop.id);
    };
    const handleDelete = () => {
        appointmentStore.deleteAppointment(prop.id);
    };

    return (
        <div style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: "#eef6fb", // light blue
            margin: 20,
            padding: 20,
            borderRadius: 16,
            height: 120,
            boxShadow: "0 4px 12px rgba(52, 152, 219, 0.15)", // blueish shadow
            borderLeft: "5px solid #3498db", // blue border
            opacity: 0.95
        }}>
            <div style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                paddingLeft: 40,
                color: "#2c3e50"
            }}>
                <div style={{
                    fontSize: 14,
                    color: "#2980b9",
                    marginBottom: 4,
                    fontWeight: 500
                }}>
                    Geplanter Termin – heute um <strong>{prop.date.format("HH:mm")}</strong>
                </div>

                <div style={{
                    fontSize: 22,
                    fontWeight: "600",
                    marginBottom: 4
                }}>
                    {prop.patient.vorname +" " +prop.patient.nachname}
                </div>

                <div style={{
                    fontSize: 16,
                    fontStyle: "italic",
                    color: "#5d6d7e"
                }}>
                    {prop.description}
                </div>
            </div>

            <div style={{
                marginLeft: 20,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 10
            }}>
                <Checkbox
                    checked={prop.checkedIn}
                    onChange={handleCheck}
                />

                <button
                    onClick={handleDelete}
                    style={{
                        backgroundColor: "#e74c3c",
                        color: "white",
                        border: "none",
                        borderRadius: 6,
                        padding: "6px 12px",
                        cursor: "pointer"
                    }}
                >
                    Delete
                </button>
            </div>
        </div>
    );
});