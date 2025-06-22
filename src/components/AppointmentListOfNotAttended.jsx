import React, {useState} from 'react';
import Checkbox from '@mui/material/Checkbox';
import "./AppointmentListOfNotAttended.css";
import {appointmentStore} from "../data/AppointmentStore.js";
import { observer } from 'mobx-react-lite';
import { XCircle } from 'lucide-react'; // Optional icon

export const AppointmentListOfNotAttended= observer(()=>{
    return (
        <div style={{width:'100%',height:'100%',  // or whatever fits your layout
            overflowY: 'auto',display:"flex", flexDirection:"column"}}>

            {appointmentStore.overdueAppointments.map((item)=>{
                return(<Appointment prop={item}/>)
            })}
        </div>
    )
})

export const Appointment = observer(({ prop }) => {
    const handleCheck = () => {
        appointmentStore.checkIn(prop.id);
    };

    return (
        <div style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: prop.checkedIn ? "#e8f5e9" : "#fff5f5",
            margin: 20,
            padding: 20,
            borderRadius: 16,
            height: 120,
            boxShadow: prop.checkedIn
                ? "0 4px 12px rgba(39,174,96,0.15)"
                : "0 4px 12px rgba(231,76,60,0.15)",
            borderLeft: prop.checkedIn ? "5px solid #27ae60" : "5px solid #e74c3c",
            opacity: 0.95
        }}>
            <div style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                paddingLeft: 40,
                color: prop.checkedIn ? "#2c3e50" : "#c0392b"
            }}>
                <div style={{
                    fontSize: 14,
                    color: prop.checkedIn ? "#27ae60" : "#e74c3c",
                    marginBottom: 4,
                    fontWeight: 500,
                }}>
                    <XCircle size={16} style={{ marginRight: 6, verticalAlign: 'middle' }} />
                    {prop.checkedIn
                        ? `Eingecheckt – Termin war um ${prop.date.format("HH:mm")}`
                        : `Nicht erschienen – Termin war um ${prop.date.format("HH:mm")}`}
                </div>

                <div style={{
                    fontWeight: "600",
                    fontSize: 22,
                    marginBottom: 4,
                }}>
                    {prop.patient.name}
                </div>

                <div style={{
                    fontSize: 16,
                    fontStyle: "italic",
                    color: "#a94442"
                }}>
                    {prop.description}
                </div>
            </div>

            <div style={{
                marginLeft: 20,
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
            }}>
                <Checkbox
                    checked={prop.checkedIn}
                    onChange={handleCheck}
                />
            </div>
        </div>
    );
});