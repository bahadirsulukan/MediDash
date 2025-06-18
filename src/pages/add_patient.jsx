import { useState } from 'react';
import './add_patient.css';
import {
  Box,
  Button,
  Grid,
  MenuItem,
  TextField,
  Typography,
  IconButton,
  Paper,
} from '@mui/material';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';

const genders = ['Männlich', 'Weiblich'];
const insuranceProviders = ['AOK', 'TK', 'DAK', 'BKK'];

const AddPatientForm = () => {
  const [illnesses, setIllnesses] = useState([{ name: '', description: '' }]);

  const handleAddIllness = () => {
    setIllnesses([...illnesses, { name: '', description: '' }]);
  };

  const handleIllnessChange = (index, field, value) => {
    const updated = [...illnesses];
    updated[index][field] = value;
    setIllnesses(updated);
  };

  return (
    <Box className="add-patient-container">
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Patient hinzufügen
      </Typography>

      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <TextField label="Vorname" fullWidth variant="outlined" />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField label="Nachname" fullWidth variant="outlined" />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Geburtsdatum"
            placeholder="JJJJ.MM.TT"
            fullWidth
            variant="outlined"
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField label="Geschlecht" select fullWidth variant="outlined">
            {genders.map((g) => (
              <MenuItem key={g} value={g}>
                {g}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField label="Versicherungsnummer" fullWidth variant="outlined" />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField label="Krankenkasse" select fullWidth variant="outlined">
            {insuranceProviders.map((kasse) => (
              <MenuItem key={kasse} value={kasse}>
                {kasse}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
      </Grid>

      {illnesses.map((illness, index) => (
        <Paper key={index} className="illness-section" elevation={0}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={4}>
              <TextField
                label="Krankheit"
                fullWidth
                value={illness.name}
                onChange={(e) =>
                  handleIllnessChange(index, 'name', e.target.value)
                }
              />
            </Grid>
            <Grid item xs={12} sm={8}>
              <TextField
                label="Beschreibung"
                fullWidth
                multiline
                minRows={3}
                value={illness.description}
                onChange={(e) =>
                  handleIllnessChange(index, 'description', e.target.value)
                }
              />
            </Grid>
          </Grid>
        </Paper>
      ))}

      <Box className="add-illness-row">
        <Typography variant="body2" sx={{ marginRight: '8px', fontWeight: 500 }}>
          weitere Krankheit hinzufügen
        </Typography>
        <IconButton onClick={handleAddIllness} size="small" color="primary">
          <AddCircleOutlineIcon />
        </IconButton>
      </Box>

      <Box mt={5} display="flex" justifyContent="flex-end">
        <Button variant="contained" color="success" size="large" className="submit-button">
          Hinzufügen
        </Button>
      </Box>
    </Box>
  );
};

export default AddPatientForm;
