import { useNavigate } from "react-router-dom";
import Checkbox from '@mui/material/Checkbox';
import "./AppointmentListOfNotAttended.css";
import {appointmentStore} from "../data/AppointmentStore.js";
import { observer } from 'mobx-react-lite';
import { XCircle } from 'lucide-react';
import dayjs from "dayjs"; // Optional icon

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
    const navigate = useNavigate();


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
                color:  "#c0392b"
            }}>
                <div style={{
                    fontSize: 14,
                    color: "#e74c3c",
                    marginBottom: 4,
                    fontWeight: 500,
                }}>
                    <XCircle size={16} style={{ marginRight: 6, verticalAlign: 'middle' }} />
                    {prop.checkedIn
                        ? `Checked in – appointment was at ${prop.date.format("HH:mm")}`
                        : `No show – appointment was at ${prop.date.format("HH:mm")}`}
                </div>

                <div onClick={()=>{navigate(`/patient/${prop.patient.id}`);}}     style={{
                    fontSize: 22,
                    fontWeight: "600",
                    marginBottom: 4,
                    cursor: "pointer",
                    transition: "color 0.2s ease, text-decoration 0.2s ease"
                }}
                     onMouseEnter={e => {
                         e.target.style.color = "#154360";
                         e.target.style.textDecoration = "underline";
                     }}
                     onMouseLeave={e => {
                         e.target.style.color = "#e74c3c";
                         e.target.style.textDecoration = "none";
                     }}>
                    {prop.patient.vorname +" " +prop.patient.nachname}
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
                    disabled={!prop.date.isSame(dayjs(), 'day')}
                />
            </div>
        </div>
    );
});