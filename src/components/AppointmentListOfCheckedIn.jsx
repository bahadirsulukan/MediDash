import React from 'react';
import Checkbox from '@mui/material/Checkbox';
import "./AppointmentListOfNotAttended.css";
import {appointmentStore} from "../data/AppointmentStore.js";
import { observer } from 'mobx-react-lite';
import { CheckCircle } from 'lucide-react'; // or use any icon library you prefer
import dayjs from 'dayjs';
import {getTimeDifferenceDescription} from "../assets/helperfunctions.js"
import {useNavigate} from "react-router-dom";

export const AppointmentListOfCheckedIn=observer(()=>{
    return (
        <div style={{width:'100%',height:'100%',  // or whatever fits your layout
            overflowY: 'auto',display:"flex", flexDirection:"column"}}>

            {appointmentStore.CheckedInAppointments.map((item)=>{
                return(<Appointment prop={item}/>)
            })}
        </div>
    )
})


export const Appointment = observer(({ prop }) => {
    const handleDelete = () => {
        appointmentStore.deleteAppointment(prop.id);
    };
    const navigate = useNavigate();

    const now = dayjs();
    const isOverdue = now.diff(prop.date, 'minute') > 15;
    const checkedInAfterOverdue = prop.checkedInAt && prop.checkedInAt.isAfter(prop.date.add(15, 'minute'));

    let backgroundColor = '#e8f5e9';
    let borderColor = '#27ae60';
    let shadowColor = 'rgba(39,174,96,0.15)';
    let statusText = (
        <>
            <CheckCircle size={16} style={{marginRight: 6, verticalAlign: 'middle'}}/>
            Eingecheckt {getTimeDifferenceDescription(prop.date,prop.checkedInAt)} – Termin war
            um <strong>{prop.date.format('HH:mm')}</strong>
        </>
    );

    if (isOverdue && checkedInAfterOverdue) {
        backgroundColor = '#fff3e0'; // light orange
        borderColor = '#f39c12'; // orange
        shadowColor = 'rgba(243,156,18,0.15)';
        statusText = (
            <>
                <CheckCircle size={16} color="#f39c12" style={{ marginRight: 6, verticalAlign: 'middle' }} />
                Eingecheckt {getTimeDifferenceDescription(prop.date,prop.checkedInAt)} – Termin war um <strong>{prop.date.format('HH:mm')}</strong>
            </>
        );
    }

    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor,
                margin: 20,
                padding: 20,
                borderRadius: 16,
                height: 120,
                boxShadow: `0 4px 12px ${shadowColor}`,
                borderLeft: `5px solid ${borderColor}`,
                opacity: 0.95,
            }}
        >
            <div
                style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    paddingLeft: 40,
                    color: '#2c3e50',
                }}
            >
                <div
                    style={{
                        fontSize: 14,
                        color: borderColor,
                        marginBottom: 4,
                        fontWeight: 500,
                    }}
                >
                    {statusText}
                </div>

                <div
                    onClick={()=>{navigate(`/patient/${prop.patient.id}`);}}     style={{
                    fontSize: 22,
                    fontWeight: "600",
                    marginBottom: 4,
                    color: "#2c3e50",
                    cursor: "pointer",
                    transition: "color 0.2s ease, text-decoration 0.2s ease"
                }}
                    onMouseEnter={e => {
                        e.target.style.color = "#3498db";
                        e.target.style.textDecoration = "underline";
                    }}
                    onMouseLeave={e => {
                        e.target.style.color = "#2c3e50";
                        e.target.style.textDecoration = "none";
                    }}
                >
                    {prop.patient.vorname +" " +prop.patient.nachname}
                </div>

                <div
                    style={{
                        fontSize: 16,
                        fontStyle: 'italic',
                        color: borderColor,
                    }}
                >
                    {prop.description}
                </div>
            </div>

            <div
                style={{
                    marginLeft: 20,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 10,
                }}
            >
                <CheckCircle color={borderColor} size={28} />

                <button
                    onClick={handleDelete}
                    style={{
                        backgroundColor: '#e74c3c',
                        color: 'white',
                        border: 'none',
                        borderRadius: 6,
                        padding: '6px 12px',
                        cursor: 'pointer',
                    }}
                >
                    Delete
                </button>
            </div>
        </div>
    );
});