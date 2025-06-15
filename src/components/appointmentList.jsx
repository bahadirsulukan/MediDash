import React from 'react';
import Checkbox from '@mui/material/Checkbox';


export function AppointmentList() {
    const [data,_setData] = React.useState([{name:"Osama Al Masalmeh",uhrzeit:"12.30 Uhr",behandlungsart:"OP"},{name:"Samer Garas",uhrzeit:"12:50 Uhr",behandlungsart:"Untersuchung"}]);
    return (
        <div style={{width:'100%',height:'100%'}}>
            {data.map((item)=>{
                return(<Appointment prop={item}/>)
            })}
        </div>
    )
}

function Appointment({prop})
{
    return(
        <div style={{flex:1,height:100, backgroundColor:"#E0E0E0",margin:30,borderRadius:20,flexDirection:"row",display:"flex"}}>
                <div style={{flex:7,color:"black",display:"flex",alignItems:'flex-start',flexDirection:"column"}}>
                        <div style={{flex:1,width:"100%",color:"black",display:"flex",alignItems:"flex-end",justifyContent:"flex-start",fontSize:13,paddingLeft:100}}>

                            Termin heute um {prop.uhrzeit}

                        </div>
                        <div style={{flex:1.5,width:"100%",color:"black",display:"flex",alignItems:"center",justifyContent:"flex-start",fontStyle:"oblique",fontSize:30,paddingLeft:100}}>

                            {prop.name}

                        </div>
                        <div style={{flex:1,width:"100%",color:"black",display:"flex",alignItems:"flex-start",justifyContent:"flex-start",paddingLeft:100}}>

                            {prop.behandlungsart}

                        </div>

                </div>
                <div style={{flex:1,justifyContent:"center",alignItems:"center",display:"flex",color:"black"}}>

                        <Checkbox/>

                </div>
        </div>
    );

}