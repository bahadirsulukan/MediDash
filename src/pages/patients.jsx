import { styled } from '@mui/material/styles';
import {
    Box,
    Table,
    TableBody,
    TableCell, 
    tableCellClasses,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Typography,
    Button,
    IconButton
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { observer } from "mobx-react-lite";
import patientStore from "../data/PatientStore";
import dayjs from "dayjs";
import SearchField from '../components/searchField';
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
        backgroundColor: theme.palette.common.white,
        color: theme.palette.common.black,
        fontSize: 22,
        fontWeight: "bold",
        borderBottom: "4px solid black"
    },
    [`&.${tableCellClasses.body}`]: {
        fontSize: 18,
    },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
    '&:nth-of-type(odd)': {
        backgroundColor: theme.palette.background.default,
    },
    '&:nth-of-type(even)': {
        backgroundColor: theme.palette.background.paper,
    },
    "&:hover": {
        backgroundColor: theme.palette.primary.light
    },
    // hide last border
    '&:last-child td, &:last-child th': {
        border: 0,
    },
}));

const StyledTypography = styled(Typography)(({ theme }) => ({
    "&": {
        fontSize: 18,
        color: theme.palette.common.black
    },
}))

const StyledButton = styled(Button)(() => ({
    "&:hover": {
        backgroundColor: "transparent",
        border: "0px solid red"
    },
}))




const Patients = observer(() => {
    const navigate = useNavigate()

    const getAge = (birthdate) => {     
        return dayjs().diff(dayjs(birthdate), "year");
    }

    const notAvailable = ""
    
    const [searchQuery, setSearchQuery] = useState("");
    
    const header = ["Name", "Versicherungsnummer", "Geburtsdatum (Alter)", "Nächster Termin", "Letzter Termin"]

    const rows = patientStore.patients.map((v) => {
        return {
            id: v.id,
            name: `${v.vorname} ${v.nachname}`,
            insurance: v.versicherungsNummer,
            birthdateAge: `${v.geburtsdatum.format("DD.MM.YYYY")} (${getAge(v.geburtsdatum)})`,
            nextAppointment: v.naechsterTermin ? v.naechsterTermin.getFormattedDate("DD.MM.YYYY") : notAvailable,
            lastAppointment: v.letzterTermin ? v.letzterTermin.getFormattedDate("DD.MM.YYYY") : notAvailable
        }
    })
    
    const [rowHover, setRowHover] = useState(rows.map((v) => {
        return {id: v.id, hover: false}
    }));


    const addPatient = () => {
        alert("test")
    }

    return (
        <Box 
            sx={{
                maxHeight: "100vh",
                overflow: "hidden",
                p: 2,
                border: "1.5px solid #dddddd",  
                borderRadius: "16px",
                backgroundColor: "#fff",
            }}
        >
            <Typography variant="h4">
            Patientenübersicht
            </Typography>
            
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignContent: "center",
                }}
                mt={2}
                mb={2}
            >
                <SearchField
                    placeholder="Patient suchen"
                    value={searchQuery}
                    onChange={(e) => {setSearchQuery(e.target.value);
                    }}
                />

                <Button 
                    variant="contained"
                    onClick={() => navigate("/add-patient")} >
                Patient hinzufügen
                </Button>
            </Box>
            <TableContainer component={Paper}>
                <Table sx={{ minWidth: 300 }} aria-label="customized table">
                    <TableHead>
                    <TableRow>
                        {header.map((v) => (
                            <StyledTableCell>
                                {v}
                            </StyledTableCell>
                        ))}
                        <StyledTableCell></StyledTableCell>
                    </TableRow>
                    </TableHead>
                    <TableBody>
                        {rows.map((p) => (
                            <StyledTableRow 
                                key={p.id} 
                                onMouseEnter={() => setRowHover(rowHover.map((v) => {
                                    return v.id === p.id ? 
                                        {id: v.id, hover: true} :
                                        {id: v.id, hover: false}
                                        
                                }))}
                                onMouseLeave={() => setRowHover(rowHover.map((v) => {
                                    return v.id === p.id ? 
                                        {id: v.id, hover: false} :
                                        v
                                }))}
                                //onClick={() => navigate(`/patient/${p.id}`)} 
                            >
                            <StyledTableCell component="th" scope="row">
                                <StyledButton 
                                    variant="text"
                                    onClick={() => 
                                        navigate(`/patient/${p.id}`)
                                    }
                                    sx={{ textTransform: "none"}}
                                >
                                    <StyledTypography>
                                    {p.name}
                                    </StyledTypography>
                                </StyledButton>
                            </StyledTableCell>
                            <StyledTableCell>{p.insurance}</StyledTableCell>
                            <StyledTableCell>{p.birthdateAge}</StyledTableCell>
                            <StyledTableCell>{p.nextAppointment}</StyledTableCell>
                            <StyledTableCell>{p.lastAppointment}</StyledTableCell>
                            
                            <StyledTableCell align="center"> 
                                <IconButton
                                    color="inherit"
                                    edge="start"
                                    onClick={() => addPatient()}
                                    sx={{
                                        p: 0,
                                        mr: 4,
                                        }}
                                >
                                    <EditIcon sx={{ fontSize: 24 }}/>
                                </IconButton>
                                <IconButton
                                    color="inherit"
                                    edge="start"
                                    onClick={() => addPatient()}
                                    sx={{
                                        p: 0,
                                        mr: 0,
                                        }}
                                >
                                    <DeleteIcon sx={{ fontSize: 24 }}/>
                                </IconButton>
                            </StyledTableCell>
                            </StyledTableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
})

export default Patients;
