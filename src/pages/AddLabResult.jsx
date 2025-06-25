import React, { useState } from "react";
import { Box, Button, TextField, Autocomplete, Select, MenuItem, InputLabel, FormControl } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import patientStore from "../data/PatientStore";
import labResultStore, { LABOR_LISTE } from "../data/LabResultStore"; // Import hinzufügen
import dayjs from "dayjs";
import { useNavigate } from "react-router-dom";

const TYPEN = ["Blutbild", "Urin", "Blutzucker", "Allergietest", "Andere"];

export default function AddLabResult() {
  const navigate = useNavigate();
  const [versicherungsIds] = useState(patientStore.getAllVersicherungIds());
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [datum, setDatum] = useState(dayjs());
  const [typ, setTyp] = useState("");
  const [customTyp, setCustomTyp] = useState("");
  const [bemerkung, setBemerkung] = useState("");
  const [labor, setLabor] = useState(LABOR_LISTE[0] || ""); // Labor hinzufügen

  // Prüfen, ob der aktuelle Typ nicht in der Liste ist
  const isCustom = typ && !TYPEN.includes(typ);

  const handleTypChange = (e) => {
    const value = e.target.value;
    if (value === "Andere") {
      setTyp("Andere");
      setCustomTyp("");
    } else {
      setTyp(value);
      setCustomTyp("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedPatient || !(typ || customTyp)) return;
    const patient = patientStore.getPatientByVersicherungsId(selectedPatient);
    if (!patient) return;
    const finalTyp = typ === "Andere" ? customTyp : typ;
    const newLabResult = {
      id: Math.floor(Math.random() * 100000),
      patientId: patient.id,
      datum,
      typ: finalTyp,
      bemerkung,
      labor, // Labor hinzufügen
    };
    labResultStore.addLabResult(newLabResult);
    navigate(-1);
  };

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
        <h1 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Laborergebnis anlegen</h1>
        <form onSubmit={handleSubmit}>
          <Box mb={2}>
            <Autocomplete
              options={versicherungsIds}
              value={selectedPatient}
              onChange={(event, newValue) => setSelectedPatient(newValue)}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Versicherungsnummer"
                  placeholder="Wähle einen Patienten"
                  variant="outlined"
                  fullWidth
                />
              )}
            />
          </Box>
          <Box mb={2}>
            <DateTimePicker
              label="Ergebnis spätestens bis"
              value={datum}
              onChange={setDatum}
              ampm={false}
              renderInput={(params) => (
                <TextField {...params} variant="outlined" fullWidth />
              )}
            />
          </Box>
          <Box mb={2}>
            <TextField
              select
              fullWidth
              label="Typ"
              value={isCustom ? "Andere" : typ}
              onChange={handleTypChange}
              variant="outlined"
              required
            >
              {TYPEN.map((t) => (
                <MenuItem key={t} value={t}>{t}</MenuItem>
              ))}
            </TextField>
          </Box>
          {(typ === "Andere" || isCustom) && (
            <TextField
              fullWidth
              label="Eigener Typ"
              value={customTyp}
              onChange={e => setCustomTyp(e.target.value)}
              required
              variant="outlined"
              placeholder="z.B. PCR-Test"
              multiline
              rows={1}
              sx={{ mb: 2 }}
            />
          )}
          <Box mb={2}>
            <TextField
              select
              fullWidth
              label="Labor"
              value={labor}
              onChange={e => setLabor(e.target.value)}
              variant="outlined"
              required
            >
              {LABOR_LISTE.map((l) => (
                <MenuItem key={l} value={l}>{l}</MenuItem>
              ))}
            </TextField>
          </Box>
          <TextField
            fullWidth
            label="Bemerkung"
            value={bemerkung}
            onChange={(e) => setBemerkung(e.target.value)}
            placeholder="Optional"
            variant="outlined"
            multiline
            rows={1}
            sx={{ mb: 2 }}
          />
          <Box mt={4} style={{ justifyContent: "space-between", display: "flex" }}>
            <Button
              type="submit"
              variant="contained"
              color="success"
              disabled={!selectedPatient || !((typ && typ !== "Andere") || customTyp)}
            >
              Speichern
            </Button>
            <Button variant="contained" color="warning" onClick={() => navigate(-1)}>
              Zurück
            </Button>
          </Box>
        </form>
      </Box>
    </LocalizationProvider>
  );
}