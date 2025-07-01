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
    IconButton,
    DialogActions,
    DialogTitle,
    Dialog
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { observer } from "mobx-react-lite";
import patientStore from "../data/PatientStore";
import dayjs from "dayjs";
import SearchField from '../components/searchField';
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import PatientInputDialog from '../components/patientInputDialog';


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
    '&:last-child td, &:last-child th': {
        border: 0,
    },
}));


const ConfirmDeleteDialog = ({open, name, onCancel, onAccept}) => {
    return (
        <Dialog
            open={open}
            onClose={onCancel}
        >
            <DialogTitle id="alert-dialog-title">
            {`Patient ${name} wirklich löschen?`}
            </DialogTitle>
            <DialogActions>
            <Button onClick={onCancel} autoFocus>
                Abbrechen
            </Button>
            <Button onClick={onAccept} variant="contained" color="warning">
                Löschen
            </Button>
            </DialogActions>
        </Dialog>
    )
}


const Patients = observer(() => {
    const navigate = useNavigate()
    const location = useLocation();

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

    const filteredRows = rows.filter((v) => {
        if (searchQuery.length == 0) {
            return true
        }
        if ([v.name, v.insurance, v.birthdateAge].some((v) => 
            String(v).toLowerCase().includes(String(searchQuery).toLowerCase())
        )) {
            return true
        }
    })

    const [firstname, setFirstname] = useState(null);
    const [lastname, setLastname] = useState(null);
    const [insurance, setInsurance] = useState(null);
    const [birthdate, setBirthdate] = useState(null);
    const [illnessAndDescription, setIllnessAndDescription] = useState([{illness: null, description: null}]);

    const isInvalid = (i) => i === null || String(i).trim().length == 0

    const submit = (e) => {
        e.preventDefault();
        if (firstname && lastname && birthdate && insurance) {
            patientStore.removePatient(editPatientID)
            const filtered = illnessAndDescription.filter((v) => isInvalid(v.illness) == false) 
            patientStore.addPatient({
                id: editPatientID,
                vorname: firstname.trim(),
                nachname: lastname.trim(),
                geburtsdatum: birthdate,
                versicherungsNummer: insurance.trim(),
                krankheiten: filtered.map((v) => v.illness.trim()),
                krankheitBeschreibungen: filtered.map((v) => {
                    return isInvalid(v.description) ? "" : v.description.trim()
            })
            });
        };
        setOpenEditPatientDialog(false)
    };

    const editPatient = (id) => {
        const p = patientStore.getPatientById(id)
        setEditPatientID(id)
        setFirstname(p.vorname)
        setLastname(p.nachname)
        setBirthdate(p.geburtsdatum)
        setInsurance(p.versicherungsNummer)
        setIllnessAndDescription(p.krankheiten.map((v, i) => {
            return {
                illness: v,
                description: p.krankheitBeschreibungen.at(i) ?? ""
            }
        }))
        setOpenEditPatientDialog(true)
    }

    const [editPatientID, setEditPatientID] = useState(null)
    const [openEditPatientDialog, setOpenEditPatientDialog] = useState(false)

    const [confirmDeletePatient, setConfirmDeletePatient] = useState(null)
    const [openConfirmDeleteDialog, setOpenConfirmDeleteDialog] = useState(false)

    return (
        <Box 
            sx={{
                maxHeight: "100vh",
                overflow: "hidden",
                p: 4,
                border: "1.5px solid #dddddd",  
                borderRadius: "16px",
                backgroundColor: "#fff",
            }}
        >
            <Typography variant="h4" mb={4}>
            Patientenübersicht
            </Typography>
            
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignContent: "center",
                }}
                mb={2}
            >
                <SearchField
                    placeholder="Patient suchen (Name, Versicherungsnummer, Geburtsdatum)"
                    value={searchQuery}
                    onChange={(e) => {setSearchQuery(e.target.value);
                    }}
                />

                <Button 
                    variant="contained"
                    onClick={() => navigate("/add-patient", { state: { backgroundLocation: location } })}
                >
                Patient hinzufügen
                </Button>
            </Box>
            <TableContainer sx={{maxHeight: "70vh"}} component={Paper}>
                <Table stickyHeader sx={{ minWidth: 300 }} aria-label="customized table">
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
                        {filteredRows.map((p) => (
                            <StyledTableRow 
                                key={p.id} 
                            >
                            <StyledTableCell component="th" scope="row"
                                onClick={() => navigate(`/patient/${p.id}`)}
                            >
                                {p.name}
                            </StyledTableCell>
                            <StyledTableCell 
                                onClick={() => navigate(`/patient/${p.id}`)}
                            >
                                {p.insurance}
                            </StyledTableCell>
                            <StyledTableCell 
                                onClick={() => navigate(`/patient/${p.id}`)}
                            >
                                {p.birthdateAge}
                            </StyledTableCell>
                            <StyledTableCell 
                                onClick={() => navigate(`/patient/${p.id}`)}
                            >
                                {p.nextAppointment}
                            </StyledTableCell>
                            <StyledTableCell 
                                onClick={() => navigate(`/patient/${p.id}`)}
                            >
                                {p.lastAppointment}
                            </StyledTableCell>
                            <StyledTableCell align="center"> 
                                <IconButton
                                    color="inherit"
                                    edge="start"
                                    onClick={() => editPatient(p.id)}
                                    sx={{
                                        p: 0,
                                        mr: 4,
                                    }}
                                >
                                    <EditIcon sx={{ fontSize: 28 }}/>
                                </IconButton>
                                <IconButton
                                    color="inherit"
                                    edge="start"
                                    onClick={() => {
                                        setConfirmDeletePatient(p);
                                        setOpenConfirmDeleteDialog(true);
                                    }}
                                    sx={{
                                        p: 0,
                                        mr: 0,
                                    }}
                                >
                                    <DeleteIcon sx={{ fontSize: 28 }}/>
                                </IconButton>
                            </StyledTableCell>
                            </StyledTableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
            <ConfirmDeleteDialog
                open={openConfirmDeleteDialog}
                name={confirmDeletePatient !== null ? confirmDeletePatient.name : ""}
                onCancel={() => {setOpenConfirmDeleteDialog(false)}}
                onAccept={() => {
                    setOpenConfirmDeleteDialog(false);
                    patientStore.removePatient(confirmDeletePatient.id);
                }}
            />
            <PatientInputDialog
                open={openEditPatientDialog}
                onClose={() => setOpenEditPatientDialog(false)}
                onSubmit={submit}
                title="Patient bearbeiten"
                firstname={firstname}
                setFirstname={setFirstname}
                lastname={lastname}
                setLastname={setLastname}
                insurance={insurance}
                setInsurance={setInsurance}
                birthdate={birthdate}
                setBirthdate={setBirthdate}
                illnessAndDescription={illnessAndDescription}
                setIllnessAndDescription={setIllnessAndDescription}
            />
        </Box>
    );
})

export default Patients;
