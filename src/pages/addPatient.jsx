import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import {useState} from "react";
import patientStore from "../data/PatientStore.js"
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { 
    TextField, 
    Button, 
    Box,
    Stack, 
    Typography
} 
from "@mui/material";
import { useNavigate } from "react-router-dom";
import { observer } from "mobx-react-lite";


const AddPatient = observer(() => {
    const navigate = useNavigate();
    const [name, setName] = useState(null);
    const [lastname, setLastname] = useState(null);
    const [insurance, setInsurance] = useState(null);
    const [birthday, setBirthday] = useState(null);
    const [illnessAndDesc, setIllnessAndDesc] = useState([{illness: null, description: null}]);
    const widthHalf = 300
    
    const isInvalid = (i) => i === null || String(i).length == 0
    
    const submit = (e) => {
        e.preventDefault();
        if (name && lastname && birthday && insurance) {
            const randomInt = Math.floor(Math.random() * 10000);
            patientStore.addPatient({
                id: randomInt,
                vorname: name,
                nachname: lastname,
                geburtsdatum: birthday,
                versicherungsNummer: insurance,
                krankheiten: illnessAndDesc.filter((v) => v.illness)
            });
        };
    };
    
    return (
           <Box
                sx={{
                    maxWidth: 800,
                    mx: "auto",
                    mt: 4,
                    p: 4,
                    boxShadow: 3,
                    borderRadius: 2,
                    backgroundColor: "#fff",
                }}
            >
                <Typography variant="h4" sx={{marginBottom: 4}}>
                Patient hinzufügen
                </Typography>
                <form onSubmit={(e) => submit(e)}>
                    <Stack
                        direction="row"
                        spacing={2}
                        marginBottom={2}
                        justifyContent={"space-between"}
                    >
                        <Box mb={2}>
                            <TextField
                                sx={{width: widthHalf}}
                                label="Vorname"
                                variant="outlined"
                                onChange={(e) => setName(e.target.value)}
                            />
                        </Box>
                        <Box mb={2}>
                            <TextField
                                sx={{width: widthHalf}}
                                label="Nachname"
                                variant="outlined"
                                onChange={(e) => setLastname(e.target.value)}
                            />
                        </Box>
                    </Stack>
                        
                    <Stack
                        direction="row"
                        spacing={2}
                        marginBottom={4}
                        justifyContent={"space-between"}
                    >
                        <Box mb={2}>
                            <TextField
                                sx={{width: widthHalf}}
                                label="Versicherungsnummer"
                                variant="outlined"
                                onChange={(e) => setInsurance(e.target.value)}
                            />
                        </Box>
                        <Box mb={2}>
                            <LocalizationProvider dateAdapter={AdapterDayjs}>
                                <DatePicker
                                    sx={{width: widthHalf}}
                                    label="Geburtstag"
                                    value={birthday}
                                    format="DD.MM.YYYY"
                                    onChange={(newValue) => setBirthday(newValue)}
                                    renderInput={(params) => (
                                        <TextField {...params} />
                                    )}
                                />
                            </LocalizationProvider>
                        </Box>
                        </Stack>
                      
                        {illnessAndDesc.map((v, index) => (
                            <Box 
                                key={index}
                                mt={4}
                                mb={0}
                                style={{ border: "0px solid black"}}
                            >
                                <TextField
                                    sx={{width: widthHalf, marginBottom: 2}}
                                    label="Krankheit"
                                    variant="outlined"
                                    onChange={(e) => setIllnessAndDesc(
                                        illnessAndDesc.map((v, i) => {
                                            return i === index ? {
                                                illness: e.target.value, 
                                                description: v.description
                                            } : e
                                        })
                                    )}
                                />
                                <TextField
                                    fullWidth
                                    label="Beschreibung"
                                    placeholder="Beschreibung der Krankheit"
                                    multiline
                                    rows={3}
                                    variant="outlined"
                                    onChange={(e) => setIllnessAndDesc(
                                        illnessAndDesc.map((v, i) => {
                                            return i === index ? {
                                                illness: v.illness, 
                                                description: e.target.value
                                            } : e
                                        })
                                    )}
                                />
                            </Box>
                        ))}
                    
                        <Button 
                            onClick={() => setIllnessAndDesc([
                                ...illnessAndDesc,
                                {illness: null, description: null}
                            ])} 
                            size="small" 
                            color="primary" 
                            sx={{ textTransform: "none", marginTop: 2}}
                        >
                            <Typography>
                            weitere Krankheit hinzufügen
                            </Typography>
                        </Button>

                        <Box
                            mt={2} 
                            style={{justifyContent: "space-between", display: "flex"}}
                        >
                            <Button 
                                type="submit" 
                                variant="contained" 
                                color="primary"
                                disabled={isInvalid(name)
                                || isInvalid(lastname)
                                || isInvalid(insurance)
                                || isInvalid(birthday)
                            }
                            >
                            Patient hinzufügen
                            </Button>
                            <Button 
                                variant="outlined" 
                                color="warning" 
                                onClick={() => navigate(-1)}>
                            Zurück
                            </Button>
                        </Box>
                </form>
            </Box>
    );
})

export default AddPatient;
