import React, { useRef, useState } from "react";
import "./document_upload.css";
import {
  Box, Button, Typography, Stack, Alert, FormControl, InputLabel, Select, MenuItem, Autocomplete, TextField,
  Dialog, DialogTitle, DialogContent, List, ListItem, ListItemButton, ListItemText, IconButton
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import CloseIcon from "@mui/icons-material/Close";
import { useDocuments } from "../context/DocumentsContext";
import patientStore from "../data/PatientStore"; // PatientStore importieren
import { v4 as uuidv4 } from "uuid";
import ArrowBackIcon from "@mui/icons-material/ArrowBack"; // Am Anfang der Datei ergänzen
import { useNavigate } from "react-router-dom"; // Am Anfang der Datei ergänzen

const DOKUMENT_TYPEN = [
  "Rezept", "Überweisung", "Laborbericht", "Sonstiges"
];

export default function DocumentUpload({ rightSidebarOpen }) {
  const navigate = useNavigate(); // Hook verwenden
  const fileInputRef = useRef(null);
  const [step, setStep] = useState(1);
  const [files, setFiles] = useState([]);
  const [docType, setDocType] = useState("");
  const [status, setStatus] = useState("");
  const [showPatientSearch, setShowPatientSearch] = useState(false);
  const [patientDialogOpen, setPatientDialogOpen] = useState(false);
  const [patientSearch, setPatientSearch] = useState("");
  const [patient, setPatient] = useState(null);
  const { addDocument } = useDocuments();

  const handleFiles = (selectedFiles) => setFiles(selectedFiles);

  const handleFileChange = (e) => handleFiles(Array.from(e.target.files));

  // Patientenauswahl-Dialog
  const renderPatientDialog = (
    <Dialog
      open={patientDialogOpen}
      onClose={() => setPatientDialogOpen(false)}
      maxWidth="md" // Dialog breiter machen
      fullWidth
      PaperProps={{
        sx: {
          minWidth: 500,
          maxWidth: 700,
          borderRadius: 4,
        }
      }}
    >
      <DialogTitle>Patient auswählen</DialogTitle>
      <DialogContent sx={{ pb: 3, pt: 2 }}>
        <TextField
          fullWidth
          placeholder="Patient suchen"
          value={patientSearch}
          onChange={e => setPatientSearch(e.target.value)}
          sx={{ mb: 2 }}
          size="small"
        />
        <List>
          {patientStore.patients
            .filter(p =>
              `${p.vorname} ${p.nachname}`.toLowerCase().includes(patientSearch.toLowerCase())
            )
            .map(p => (
              <ListItem key={p.id} disablePadding>
                <ListItemButton
                  selected={patient && patient.id === p.id}
                  onClick={() => {
                    setPatient({ id: p.id, name: `${p.vorname} ${p.nachname}` });
                    setPatientDialogOpen(false);
                  }}
                >
                  <ListItemText primary={`${p.vorname} ${p.nachname}`} />
                </ListItemButton>
              </ListItem>
            ))}
        </List>
      </DialogContent>
    </Dialog>
  );

  const handleUpload = () => {
    setStatus("Hochladen...");
    let uploads = 0;
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = e => {
        addDocument({
          id: uuidv4(),
          name: file.name,
          docType: docType || "PDF",
          patient: patient ? patient.name : "Unbekannt",
          patientId: patient ? patient.id : null,
          date: new Date().toISOString(),
          url: e.target.result // <-- Datei als Data-URL speichern!
        });
        uploads++;
        if (uploads === files.length) {
          setStatus("Upload erfolgreich!");
          setFiles([]);
          setDocType("");
          setPatient(null);
          setStep(1);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  return (
    <Box className={`document-upload-page${rightSidebarOpen ? " with-right-sidebar" : ""}`}>
      <Typography
        variant="h4"
        style={{ color: "#169da7" }} // gleiche Farbe wie Dokumentenliste
        fontWeight={700}
        mb={4}
        align="center"
      >
        Dokumente hochladen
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
              variant="outlined"
              color="primary"
              onClick={() => navigate(-1)} // Hier anpassen!
              sx={{
                fontWeight: 600,
                borderColor: "primary.main",
                color: "primary.main",
                borderRadius: 2,
                '&:hover': {
                  borderColor: "primary.main",
                  backgroundColor: "rgba(17, 131, 139, 0.04)",
                }
              }}
            >
              Zurück
            </Button>
            <Button
              variant="contained"
              color="primary"
              disabled={files.length === 0}
              onClick={() => setStep(2)}
              sx={{
                fontWeight: 600,
                borderRadius: 2
              }}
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

      {renderPatientDialog}

      {status && (
        <Alert severity={status.includes("erfolgreich") ? "success" : "info"} sx={{ mt: 3 }}>
          {status}
        </Alert>
      )}
    </Box>
  );
}