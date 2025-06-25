import React, { useRef, useState } from "react";
import {
  Box, Button, Typography, Stack, Alert, TextField
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { useInvoices } from "../context/InvoicesContext";
import "./Rechnung.css"; // dein bestehendes CSS

export default function RechnungUpload() {
  const fileInputRef = useRef(null);
  const [step, setStep] = useState(1);
  const [files, setFiles] = useState([]);
  const [form, setForm] = useState({ vorname: "", nachname: "", id: "", datum: "" });
  const [status, setStatus] = useState("");
  const { addInvoice } = useInvoices();

  const handleFiles = (selectedFiles) => setFiles(selectedFiles);
  const handleFileChange = (e) => handleFiles(Array.from(e.target.files));

  const handleUpload = () => {
    const idNumber = parseInt(form.id);
    if (isNaN(idNumber) || idNumber < 1 || idNumber > 10) {
      setStatus("Fehler: ID muss zwischen 1 und 10 liegen.");
      return;
    }

    setStatus("Hochladen...");
    setTimeout(() => {
      const patient = `${form.vorname} ${form.nachname}`.trim();
      files.forEach(file => {
        addInvoice({
          name: file.name,
          docType: `ID-${form.id}`,
          patient: patient || "Unbekannt",
          date: form.datum
        });
      });

      setStatus("Upload erfolgreich!");
      setFiles([]);
      setForm({ vorname: "", nachname: "", id: "", datum: "" });
      setStep(1);
    }, 1200);
  };

  return (
    <Box className="document-upload-page">
      <Typography variant="h5" color="primary" fontWeight={700} mb={3} align="center">
        Rechnung(en) hochladen
      </Typography>

      {step === 1 && (
        <>
          <Box className="document-upload-dropzone" onClick={() => fileInputRef.current.click()}>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="application/pdf"
              style={{ display: "none" }}
              onChange={handleFileChange}
            />
            <CloudUploadIcon sx={{ fontSize: 48, color: "primary.main" }} />
            <Typography mt={2}>Dateien hierher ziehen oder klicken zum Auswählen</Typography>
            <Typography variant="body2" color="text.secondary">Nur PDF erlaubt</Typography>
          </Box>
          {files.length > 0 && (
            <Box mb={2}>
              <Typography variant="subtitle2">Ausgewählte Dateien:</Typography>
              <ul className="document-upload-filelist">
                {files.map((file, idx) => <li key={idx}>{file.name}</li>)}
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

      {step === 2 && (
        <>
          <TextField
            fullWidth label="Vorname" value={form.vorname}
            onChange={(e) => setForm({ ...form, vorname: e.target.value })} sx={{ mb: 3 }}
          />
          <TextField
            fullWidth label="Nachname" value={form.nachname}
            onChange={(e) => setForm({ ...form, nachname: e.target.value })} sx={{ mb: 3 }}
          />
          <TextField
            fullWidth label="ID (1–10)" value={form.id} type="number"
            onChange={(e) => setForm({ ...form, id: e.target.value })} sx={{ mb: 3 }}
          />
          <TextField
            fullWidth label="Datum" value={form.datum} type="datetime-local"
            onChange={(e) => setForm({ ...form, datum: e.target.value })} sx={{ mb: 3 }}
            InputLabelProps={{ shrink: true }}
          />
          <Stack direction="row" spacing={2} justifyContent="center">
            <Button variant="outlined" onClick={() => setStep(1)}>Zurück</Button>
            <Button
              variant="contained"
              color="primary"
              disabled={!form.vorname || !form.nachname || !form.id || !form.datum}
              onClick={handleUpload}
            >
              Hochladen
            </Button>
          </Stack>
        </>
      )}

      {status && (
        <Alert severity={status.includes("Fehler") ? "error" : "success"} sx={{ mt: 3 }}>
          {status}
        </Alert>
      )}
    </Box>
  );
}
