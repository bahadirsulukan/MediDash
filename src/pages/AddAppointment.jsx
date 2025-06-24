import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import {useState} from "react";
import dayjs from "dayjs";
import patientStore from "../data/PatientStore.js"
import React from "react";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import {  TextField, Button, Box, Autocomplete,} from "@mui/material";
import { useNavigate } from "react-router-dom";
const AddAppointment = () => {
    const navigate = useNavigate();
    const [versicherungsIds,setVersicherungsIds] = useState(patientStore.getAllVersicherungIds());
    const [dateTime, setDateTime] = useState(dayjs());
    const [selectedPatient, setSelectedPatient] = useState(null);
    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Box
                sx={{
                    maxWidth: 600,
                    mx: "auto",
                    mt: 6,
                    p: 4,
                    boxShadow: 3,
                    borderRadius: 2,
                    backgroundColor: "#fff",
                }}
            >
                <h1 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Termin hinzufügen</h1>

                <form>
                    <Box mb={2}>
                        <Autocomplete
                            options={versicherungsIds}
                            value={selectedPatient}
                            onChange={(event, newValue) => setSelectedPatient(newValue)}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    label="Patientenname"
                                    placeholder="Wähle einen Patienten"
                                />
                            )}
                        />
                    </Box>

                    <Box mb={2}>
                        <DateTimePicker
                            label="Datum & Uhrzeit"
                            value={dateTime}
                            onChange={(newValue) => setDateTime(newValue)}
                            minutesStep={30}
                            ampm={false}
                            renderInput={(params) => (
                                <TextField fullWidth {...params} />
                            )}
                        />
                    </Box>

                    <Box mb={2}>
                        <TextField
                            fullWidth
                            label="Beschreibung"
                            placeholder="Beschreibung des Termins"
                            multiline
                            rows={3}
                            variant="outlined"
                        />
                    </Box>

                    <Box mt={4} style={{justifyContent:"space-between",display:"flex"}}>
                        <Button type="submit" variant="contained" color="success">
                            Termin speichern
                        </Button>
                        <Button variant="contained" color="warning" onClick={() => navigate(-1)}>
                            Verwerfen
                        </Button>
                    </Box>
                </form>
            </Box>
        </LocalizationProvider>
    );
};

export default AddAppointment;