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
  const [success, setSuccess] = useState(false);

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
    const versicherungsNummer = selectedPatient.split(" ")[0];
    const patient = patientStore.getPatientByVersicherungsId(versicherungsNummer);
    if (!patient) return;
    const finalTyp = typ === "Andere" ? customTyp : typ;
    const newLabResult = {
      id: Math.floor(Math.random() * 100000),
      patientId: patient.id,
      datum,
      typ: finalTyp,
      bemerkung,
      labor,
    };
    labResultStore.addLabResult(newLabResult);
    setSuccess(true); // Erfolgsmeldung anzeigen
    setTimeout(() => {
      navigate(-1);
    }, 1500); // Nach 1,5 Sekunden zurück
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box
        sx={{
          maxWidth: 600,
          mx: "auto",
          mt: 8,
          p: 6,
          borderRadius: "24px",
          background: "#fff",
          boxShadow: "0 4px 24px 0 rgba(0,0,0,0.08), 0 1.5px 6px 0 rgba(30,144,255,0.04)",
          border: "1.5px solid #f0f1f3",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <h1 style={{
          fontSize: "2.2rem",
          fontWeight: 700,
          marginBottom: "2rem",
          marginTop: 0,
          textAlign: "center",
          color: "#222",
          letterSpacing: "0.5px"
        }}>
          Laborergebnis anlegen
        </h1>
        {success && (
          <div style={{
            background: "#e8f5e9",
            color: "#388e3c",
            borderRadius: 10,
            padding: "12px 24px",
            marginBottom: 24,
            fontWeight: 600,
            fontSize: "1.1rem",
            textAlign: "center"
          }}>
            Laborergebnis wurde erfolgreich angelegt!
          </div>
        )}
        <form onSubmit={handleSubmit} style={{ width: "100%" }}>
          <Box mb={3}>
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
          <Box mb={3}>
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
          <Box mb={3}>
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
              sx={{ mb: 3 }}
            />
          )}
          <Box mb={3}>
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
            sx={{ mb: 3 }}
          />
          <Box mt={5} style={{ justifyContent: "space-between", display: "flex" }}>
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