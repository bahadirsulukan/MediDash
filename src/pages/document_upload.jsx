import React, { useRef, useState } from "react";
import "./document_upload.css";
import {
  Box, Button, Typography, Stack, Alert, FormControl, InputLabel, Select, MenuItem, Autocomplete, TextField
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { useDocuments } from "../context/DocumentsContext";

const DOKUMENT_TYPEN = [
  "Rezept", "Überweisung", "Laborbericht", "Sonstiges"
];

const PATIENTEN = [
  { id: 1, name: "Anna Müller" },
  { id: 2, name: "Lukas Schmidt" },
  { id: 3, name: "Fatima Alami" }
];

export default function DocumentUpload() {
  const fileInputRef = useRef(null);
  const [step, setStep] = useState(1);
  const [files, setFiles] = useState([]);
  const [docType, setDocType] = useState("");
  const [patient, setPatient] = useState(null);
  const [status, setStatus] = useState("");
  const { addDocument } = useDocuments();

  const handleFiles = (selectedFiles) => setFiles(selectedFiles);

  const handleFileChange = (e) => handleFiles(Array.from(e.target.files));

  const handleUpload = () => {
    setStatus("Hochladen...");
    setTimeout(() => {
      files.forEach(file => {
        addDocument({
          name: file.name,
          docType,
          patient: patient ? patient.name : "Unbekannt",
          date: new Date().toISOString()
        });
      });
      setStatus("Upload erfolgreich!");
      setFiles([]);
      setDocType("");
      setPatient(null);
      setStep(1);
    }, 1200);
  };

  return (
    <Box className="document-upload-page">
      <Typography variant="h5" color="primary" fontWeight={700} mb={3} align="center">
        Dokument(e) scannen & hochladen
      </Typography>

      {/* Schritt 1: Datei auswählen */}
      {step === 1 && (
        <>
          <Box
            className="document-upload-dropzone"
            onClick={() => fileInputRef.current.click()}
          >
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*,application/pdf"
              style={{ display: "none" }}
              onChange={handleFileChange}
            />
            <CloudUploadIcon sx={{ fontSize: 48, color: "primary.main" }} />
            <Typography variant="body1" mt={2}>
              Dateien hierher ziehen oder klicken zum Auswählen
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Unterstützt: Bilder & PDFs, mehrere Dateien möglich
            </Typography>
          </Box>
          {files.length > 0 && (
            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle2">Ausgewählte Dateien:</Typography>
              <ul className="document-upload-filelist">
                {files.map((file, idx) => (
                  <li key={idx}>{file.name}</li>
                ))}
              </ul>
            </Box>
          )}
          <Stack direction="row" spacing={2} justifyContent="center">
            <Button
              variant="contained"
              color="primary"
              disabled={files.length === 0}
              onClick={() => setStep(2)}
            >
              Weiter
            </Button>
          </Stack>
        </>
      )}

      {/* Schritt 2: Typ & Patient auswählen */}
      {step === 2 && (
        <>
          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel id="doc-type-label">Dokument-Typ</InputLabel>
            <Select
              labelId="doc-type-label"
              value={docType}
              label="Dokument-Typ"
              onChange={e => setDocType(e.target.value)}
            >
              <MenuItem value=""><em>Bitte wählen</em></MenuItem>
              {DOKUMENT_TYPEN.map(t => <MenuItem key={t} value={t}>{t}</MenuItem>)}
            </Select>
          </FormControl>
          <Autocomplete
            options={PATIENTEN}
            getOptionLabel={option => option.name}
            value={patient}
            onChange={(_, newValue) => setPatient(newValue)}
            renderInput={(params) => (
              <TextField {...params} label="Patient suchen & auswählen" variant="outlined" />
            )}
            sx={{ mb: 3 }}
            isOptionEqualToValue={(option, value) => option.id === value?.id}
          />
          <Stack direction="row" spacing={2} justifyContent="center">
            <Button
              variant="outlined"
              color="primary"
              onClick={() => setStep(1)}
            >
              Zurück
            </Button>
            <Button
              variant="contained"
              color="primary"
              disabled={!docType || !patient}
              onClick={handleUpload}
            >
              Hochladen
            </Button>
          </Stack>
        </>
      )}

      {status && (
        <Alert severity={status.includes("erfolgreich") ? "success" : "info"} sx={{ mt: 3 }}>
          {status}
        </Alert>
      )}
    </Box>
  );
}