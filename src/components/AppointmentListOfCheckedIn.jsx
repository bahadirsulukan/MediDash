import React from 'react';
import "./AppointmentListOfNotAttended.css";
import {appointmentStore} from "../data/AppointmentStore.js";
import { observer } from 'mobx-react-lite';
import { CheckCircle } from 'lucide-react';
import dayjs from 'dayjs';
import {getTimeDifferenceDescription} from "../assets/helperfunctions.js"
import {useNavigate} from "react-router-dom";

export const AppointmentListOfCheckedIn=observer(()=>{
    return (
        <div style={{width:'100%',height:'100%',
            overflowY: 'auto',display:"flex", flexDirection:"column"}}>

            {appointmentStore.CheckedInAppointments.map((item)=>{
                return(<Appointment prop={item}/>)
            })}
        </div>
    )
})


export const Appointment = observer(({ prop }) => {
    const navigate = useNavigate();

    const now = dayjs();
    const isOverdue = now.diff(prop.date, 'minute') > 15;
    const checkedInAfterOverdue = prop.checkedInAt && prop.checkedInAt.isAfter(prop.date.add(15, 'minute'));

    const isSelected = appointmentStore.isSelected(prop.id);

    let backgroundColor = '#e8f5e9';

    let borderColor = '#27ae60';
    let shadowColor = 'rgba(39,174,96,0.15)';

    if (isSelected) {
        shadowColor = 'rgb(26,154,2)';
    }

    if (isOverdue && checkedInAfterOverdue) {
        backgroundColor = '#fff3e0';
        borderColor = '#f39c12';
        shadowColor = 'rgba(243,156,18,0.15)';
        if (isSelected) {
            shadowColor = 'rgb(250,153,0)';
        }
    }

    let statusText = (
        <>
            <CheckCircle size={16} style={{ marginRight: 6, verticalAlign: 'middle' }} />
            Checked in {getTimeDifferenceDescription(prop.date, prop.checkedInAt)} – appointment was
            at <strong>{prop.date.format('HH:mm')}</strong>
        </>
    );

    const handleSelect = () => {
        appointmentStore.setSelectedAppointment(prop.id);
    };

    const handleDelete = () => {
        appointmentStore.deleteAppointment(prop.id);
    };

    return (
        <div
            onClick={handleSelect}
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
                cursor: 'pointer',
                transition: 'box-shadow 0.3s, border-color 0.3s',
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
                    onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/patient/${prop.patient.id}`);
                    }}
                    style={{
                        fontSize: 22,
                        fontWeight: '600',
                        marginBottom: 4,
                        color: '#2c3e50',
                        cursor: 'pointer',
                        transition: 'color 0.2s ease, text-decoration 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                        e.target.style.color = '#27ae60';
                        e.target.style.textDecoration = 'underline';
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.color = '#2c3e50';
                        e.target.style.textDecoration = 'none';
                    }}
                >
                    {prop.patient.vorname + ' ' + prop.patient.nachname}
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
                onClick={(e) => e.stopPropagation()}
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