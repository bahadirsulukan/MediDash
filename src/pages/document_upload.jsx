import React, { useRef, useState } from "react";
import "./document_upload.css";
import {
  Box, Button, Typography, Stack, Alert, FormControl, InputLabel, Select, MenuItem, Autocomplete, TextField,
  Dialog, DialogTitle, DialogContent, List, ListItem, ListItemButton, ListItemText, IconButton
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import CloseIcon from "@mui/icons-material/Close";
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
  const [showPatientSearch, setShowPatientSearch] = useState(false);
  const [patientDialogOpen, setPatientDialogOpen] = useState(false);
  const [patientSearch, setPatientSearch] = useState("");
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
          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel id="patient-label">Patient</InputLabel>
            <Select
              labelId="patient-label"
              value={patient ? patient.id : ""}
              label="Patient"
              onClick={() => setPatientDialogOpen(true)}
              renderValue={() => patient ? patient.name : "Patient auswählen"}
              readOnly
              sx={{ background: "#fff" }}
            >
              {/* Das eigentliche Select-Menü bleibt leer, Auswahl erfolgt im Dialog */}
            </Select>
          </FormControl>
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

      {/* Patientenauswahl-Dialog */}
      <Dialog open={patientDialogOpen} onClose={() => setPatientDialogOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>
          Patient auswählen
          <IconButton
            aria-label="close"
            onClick={() => setPatientDialogOpen(false)}
            sx={{ position: 'absolute', right: 8, top: 8 }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            placeholder="Patient suchen"
            value={patientSearch}
            onChange={e => setPatientSearch(e.target.value)}
            sx={{ mb: 2 }}
            size="small"
          />
          <List>
            {PATIENTEN.filter(p =>
              p.name.toLowerCase().includes(patientSearch.toLowerCase())
            ).map(p => (
              <ListItem key={p.id} disablePadding>
                <ListItemButton
                  selected={patient && patient.id === p.id}
                  onClick={() => {
                    setPatient(p);
                    setPatientDialogOpen(false);
                    setPatientSearch("");
                  }}
                >
                  <ListItemText primary={p.name} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </DialogContent>
      </Dialog>

      {status && (
        <Alert severity={status.includes("erfolgreich") ? "success" : "info"} sx={{ mt: 3 }}>
          {status}
        </Alert>
      )}
    </Box>
  );
}