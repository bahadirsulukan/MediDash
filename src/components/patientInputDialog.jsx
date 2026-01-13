import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { 
    TextField, 
    Button, 
    Box,
    Stack, 
    Typography,
    Modal
} 
from "@mui/material";
import dayjs from 'dayjs';


function PatientInputDialog({
    open,
    onClose,
    onSubmit,
    title,
    firstname,
    setFirstname,
    lastname,
    setLastname,
    insurance,
    setInsurance,
    birthdate,
    setBirthdate,
    illnessAndDescription,
    setIllnessAndDescription
}) {
    
    const widthHalf = 300

    const isInvalid = (i) => i === null || String(i).trim().length == 0

    return (
        <Modal
            open={open}
            onClose={onClose}
        >
            <Box
                sx={{
                    position: "absolute",
                    top: "40%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 800,
                    bgcolor: "#fff",
                    boxShadow: 24,
                    p: 4,
                    borderRadius: 2,
                    overflowY: "scroll",
                    maxHeight: "80vh"
                }}
            >
                <Typography variant="h4" sx={{marginBottom: 4}}>
                {title}
                </Typography>
                <form onSubmit={onSubmit}>
                    <Stack
                        direction="row"
                        spacing={2}
                        marginBottom={2}
                        justifyContent={"space-between"}
                    >
                        <Box mb={2}>
                            <TextField
                                sx={{width: widthHalf}}
                                    label="First name"
                                value={firstname}
                                variant="outlined"
                                onChange={(e) => setFirstname(e.target.value)}
                            />
                        </Box>
                        <Box mb={2}>
                            <TextField
                                sx={{width: widthHalf}}
                                    label="Last name"
                                value={lastname}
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
                                    label="Insurance number"
                                value={insurance}
                                variant="outlined"
                                onChange={(e) => setInsurance(e.target.value)}
                            />
                        </Box>
                        <Box mb={2}>
                            <LocalizationProvider dateAdapter={AdapterDayjs}>
                                <DatePicker
                                    minDate={dayjs("1900-01-01")}
                                    disableFuture
                                    sx={{width: widthHalf}}
                                        label="Birthdate"
                                    value={birthdate}
                                    format="DD.MM.YYYY"
                                    onChange={(newValue) => setBirthdate(newValue)}
                                />
                            </LocalizationProvider>
                        </Box>
                        </Stack>
                        
                    {illnessAndDescription.map((v, index) => (
                        <Box 
                            key={index}
                            mt={4}
                        >
                            <TextField
                                sx={{width: widthHalf, marginBottom: 2}}
                                    label="Condition"
                                variant="outlined"
                                value={v.illness}
                                onChange={(e) => setIllnessAndDescription(
                                    illnessAndDescription.map((v, i) => {
                                        return i === index ? {
                                            illness: e.target.value, 
                                            description: v.description
                                        } : v
                                    })
                                )}
                            />
                            <TextField
                                fullWidth
                                label="Beschreibung"
                                    value={v.description}
                                    placeholder="Condition description"
                                multiline
                                rows={3}
                                variant="outlined"
                                onChange={(e) => setIllnessAndDescription(
                                    illnessAndDescription.map((v, i) => {
                                        return i === index ? {
                                            illness: v.illness, 
                                            description: e.target.value
                                        } : v
                                    })
                                )}
                            />
                        </Box>
                    ))}

                    <Button 
                        onClick={() => setIllnessAndDescription([
                            ...illnessAndDescription,
                            {illness: null, description: null}
                        ])} 
                        size="small" 
                        color="primary" 
                        sx={{ textTransform: "none", marginTop: 2}}
                    >
                        <Typography>
                            Add another condition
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
                            disabled={
                                isInvalid(firstname) ||
                                isInvalid(lastname) ||
                                isInvalid(insurance) ||
                                isInvalid(birthdate)
                            }   
                        >
                            Save patient
                        </Button>
                        <Button 
                            variant="contained" 
                            color="warning" 
                            onClick={onClose}
                        >
                            Back
                        </Button>
                    </Box>
                </form>
            </Box>
        </Modal>
    );
}
    
export default PatientInputDialog;
