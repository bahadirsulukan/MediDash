import React from 'react';
import Checkbox from '@mui/material/Checkbox';
import {appointmentStore} from "../data/AppointmentStore.js";
import { observer } from 'mobx-react-lite';
import { useNavigate } from "react-router-dom";
import dayjs from 'dayjs'
export const AppointmentList=observer(()=>{
    return (
    <div style={{width:'100%',height:'100%',
        overflowY: 'auto',display:"flex", flexDirection:"column"}}>

        {appointmentStore.notCheckedInAppointments.map((item)=>{
            return(<Appointment prop={item}/>)
        })}
    </div>
)
})




export const Appointment = observer(({ prop }) => {
    const navigate = useNavigate();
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
            backgroundColor: "#eef6fb",
            margin: 20,
            padding: 20,
            borderRadius: 16,
            height: 120,
            boxShadow: "0 4px 12px rgba(52, 152, 219, 0.15)",
            borderLeft: "5px solid #3498db",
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
                    Scheduled appointment – today at <strong>{prop.date.format("HH:mm")}</strong>
                </div>

                <div onClick={()=>{navigate(`/patient/${prop.patient.id}`);}}     style={{
                    fontSize: 22,
                    fontWeight: "600",
                    marginBottom: 4,
                    color: "#1f618d",
                    cursor: "pointer",
                    transition: "color 0.2s ease, text-decoration 0.2s ease"
                }}
                     onMouseEnter={e => {
                         e.target.style.color = "#154360";
                         e.target.style.textDecoration = "underline";
                     }}
                     onMouseLeave={e => {
                         e.target.style.color = "#1f618d";
                         e.target.style.textDecoration = "none";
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
                    disabled={!prop.date.isSame(dayjs(), 'day')}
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