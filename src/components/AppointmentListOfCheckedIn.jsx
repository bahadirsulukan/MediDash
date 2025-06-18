import React from 'react';
import Checkbox from '@mui/material/Checkbox';


export function AppointmentListOfCheckedIn() {
    const [data,_setData] = React.useState([{name:"Osama Al Masalmeh",uhrzeit:"12.30 Uhr",behandlungsart:"OP"},{name:"Samer Garas",uhrzeit:"12:50 Uhr",behandlungsart:"Untersuchung"},{name:"Samer Garas",uhrzeit:"12:50 Uhr",behandlungsart:"Untersuchung"},{name:"Samer Garas",uhrzeit:"12:50 Uhr",behandlungsart:"Untersuchung"},{name:"Samer Garas",uhrzeit:"12:50 Uhr",behandlungsart:"Untersuchung"},{name:"Samer Garas",uhrzeit:"12:50 Uhr",behandlungsart:"Untersuchung"},{name:"Samer Garas",uhrzeit:"12:50 Uhr",behandlungsart:"Untersuchung"},{name:"Samer Garas",uhrzeit:"12:50 Uhr",behandlungsart:"Untersuchung"},{name:"Samer Garas",uhrzeit:"12:50 Uhr",behandlungsart:"Untersuchung"},{name:"Samer Garas",uhrzeit:"12:50 Uhr",behandlungsart:"Untersuchung"},{name:"Samer Garas",uhrzeit:"12:50 Uhr",behandlungsart:"Untersuchung"},{name:"Samer Garas",uhrzeit:"12:50 Uhr",behandlungsart:"Untersuchung"},{name:"Samer Garas",uhrzeit:"12:50 Uhr",behandlungsart:"Untersuchung"},{name:"Samer Garas",uhrzeit:"12:50 Uhr",behandlungsart:"Untersuchung"},{name:"Samer Garas",uhrzeit:"12:50 Uhr",behandlungsart:"Untersuchung"},{name:"Samer Garas",uhrzeit:"12:50 Uhr",behandlungsart:"Untersuchung"},{name:"Samer Garas",uhrzeit:"12:50 Uhr",behandlungsart:"Untersuchung"},{name:"Samer Garas",uhrzeit:"12:50 Uhr",behandlungsart:"Untersuchung"},{name:"Samer Garas",uhrzeit:"12:50 Uhr",behandlungsart:"Untersuchung"}]);
    return (
        <div style={{width:'100%',height:'100%',  // or whatever fits your layout
            overflowY: 'auto',display:"flex", flexDirection:"column"}}>
            <h2 style={{alignSelf:"flex-start",fontSize: '24px',
                fontWeight: '700',
                marginBottom: '16px',
                color: '#333',
                paddingLeft:"8%",
                paddingBottom: '8px',
                letterSpacing: '0.5px'}}>Eingecheckte Personen</h2>
            {data.map((item)=>{
                return(<Appointment prop={item}/>)
            })}
        </div>
    )
}

function Appointment({prop})
{
    return (
        <div style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: "#F5F5F5",
            margin: 20,
            padding: 20,
            borderRadius: 16,
            height: 120,
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
        }}>
            <div style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                paddingLeft: 40,
                color: "#333"
            }}>
                <div style={{
                    fontSize: 14,
                    color: "#555",
                    marginBottom: 4
                }}>
                    Termin heute um <strong>{prop.uhrzeit}</strong>
                </div>

                <div style={{
                    fontSize: 26,
                    fontWeight: "600",
                    marginBottom: 4
                }}>
                    {prop.name}
                </div>

                <div style={{
                    fontSize: 16,
                    fontStyle: "italic",
                    color: "#777"
                }}>
                    {prop.behandlungsart}
                </div>
            </div>

            <div style={{
                marginLeft: 20,
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
            }}>
                <Checkbox/>
            </div>
        </div>
    );

}