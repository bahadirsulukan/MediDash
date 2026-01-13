import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import {useState} from "react";
import patientStore from "../data/PatientStore.js"
import React from "react";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import {TextField, Button, Box, Autocomplete, Modal,} from "@mui/material";
import { useNavigate } from "react-router-dom";
import {appointmentStore} from "../data/AppointmentStore";
import { observer } from "mobx-react-lite";
const AddAppointment =observer(()=>{
    const navigate = useNavigate();
    const [versicherungsIdsAndNames] = useState(patientStore.getAllVersicherungIds());
    const [dateTime, setDateTime] = useState(null);
    const [selectedPatient, setSelectedPatient] = useState(null);
    const [beschreibung, setBeschreibung] = useState("");
    const [showSuccess, setShowSuccess] = useState(false);
    const [showFailure, setShowFailure] = useState(false);

    return (
        <Modal open  onClose={() => navigate(-1)}>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Box
                sx={{
                    position: "absolute",
                    top: "40%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 600,
                    bgcolor: "#fff",
                    boxShadow: 24,
                    p: 4,
                    borderRadius: 2,
                }}
            >
                <h1 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Add appointment</h1>

                <form onSubmit={(e) => {
                    e.preventDefault(); // prevents page reload
                    if (selectedPatient && dateTime) {
                        const patient = patientStore.getPatientByVersicherungsId(selectedPatient);
                        const randomInt = Math.floor(Math.random() * 10000);
                        let success =appointmentStore.addAppointment({
                            id: randomInt,
                            date: dateTime,
                            patient,
                            description: beschreibung,
                            checkedIn: false,
                        });
                        if(success){
                            setSelectedPatient(null);
                            setDateTime(null);
                            setBeschreibung("");
                            setShowSuccess(true);
                            setTimeout(() => setShowSuccess(false), 3000);
                        }else
                        {
                            setShowFailure(true);
                            setTimeout(() => setShowFailure(false), 3000);
                        }


                    }
                }}>
                    <Box mb={2}>
                        <Autocomplete
                            options={versicherungsIdsAndNames}
                            value={selectedPatient}

                            onChange={(event, newValue,) => {
                                if(newValue){setSelectedPatient(newValue.split(" ")[0])}
                                else{setSelectedPatient(null)}


                            }}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    label="Insurance number"
                                    placeholder="Select a patient"
                                />
                            )}
                        />
                    </Box>



                    <Box mb={2}>
                        <DateTimePicker
                            label="Date & time"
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
                            value={beschreibung}
                            fullWidth
                            label="Description"
                            placeholder="Appointment description"
                            multiline
                            rows={3}
                            variant="outlined"
                            onChange={(e) => setBeschreibung(e.target.value)}
                        />
                    </Box>
                    {showSuccess && (
                        <Box mb={2} sx={{ color: "green", fontWeight: "bold" }}>
                            Appointment saved successfully!
                        </Box>
                    )}
                    {showFailure && (
                        <Box mb={2} sx={{ color: "red", fontWeight: "bold" }}>
                            Appointment conflict!
                        </Box>
                    )}
                    <Box mt={4} style={{justifyContent: "space-between", display: "flex"}}>
                        <Button type="submit" variant="contained" color="success"
                                disabled={selectedPatient === null || dateTime === null}

                        >
                            Save appointment
                        </Button>
                        <Button variant="contained" color="warning" onClick={() => navigate(-1)}>
                            Back
                        </Button>
                    </Box>

                </form>
            </Box>
        </LocalizationProvider>
        </Modal>
    );
})

export default AddAppointment;