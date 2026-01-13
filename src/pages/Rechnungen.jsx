import React, { useRef, useState } from "react";
import "./Rechnungen.css";
import {
  Box, Button, Typography, Stack, TextField, Dialog, DialogTitle, DialogContent,
  List, ListItem, ListItemButton, ListItemText, Alert
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import patientStore from "../data/PatientStore";
import { useInvoices } from "../context/InvoicesContext";
import { v4 as uuidv4 } from "uuid";


export default function InvoiceUpload() {
  const fileInputRef = useRef(null);
  const [files, setFiles] = useState([]);
  const [step, setStep] = useState(1);
  const [patientDialogOpen, setPatientDialogOpen] = useState(false);
  const [patientSearch, setPatientSearch] = useState("");
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("");
  const { addInvoice } = useInvoices();

  const handleFileChange = (e) => {
    setFiles(Array.from(e.target.files));
  };

  const handlePatientSelect = (patient) => {
    setSelectedPatient(patient);
    setPatientDialogOpen(false);
  };

  const handleUpload = () => {
    if (!date) {
      setStatus("Please enter a date!");
      return;
    }

    if (!selectedPatient) {
      setStatus("Please select a patient!");
      return;
    }

    setStatus("Uploading...");
    let uploads = 0;
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        addInvoice({
          id: uuidv4(),
          name: file.name,
          patient: `${selectedPatient.vorname} ${selectedPatient.nachname}`,
          patientVersNr: selectedPatient.versicherungsNummer,
          date: date,
          url: e.target.result
        });
        uploads++;
        if (uploads === files.length) {
          setStatus("Upload successful!");
          setFiles([]);
          setSelectedPatient(null);
          setDate("");
          setStep(1);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  return (
    <Box className="invoice-upload-page">
      <Typography variant="h5" align="center" fontWeight={700} mb={3}>
        Scan & upload invoice
      </Typography>

      {step === 1 && (
        <>
          <Box
            className="invoice-upload-dropzone"
            onClick={() => fileInputRef.current.click()}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf"
              multiple
              style={{ display: "none" }}
              onChange={handleFileChange}
            />
            <CloudUploadIcon className="invoice-upload-icon" />
            <Typography mt={2}>
              Drag files here or click to select
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Supported: PDF, multiple files allowed
            </Typography>
          </Box>

          {files.length > 0 && (
            <ul className="invoice-upload-filelist">
              {files.map((file, idx) => <li key={idx}>{file.name}</li>)}
            </ul>
          )}

          <Stack direction="row" spacing={2} justifyContent="center">
           <Button
               variant="outlined"
               color="primary"
               onClick={() => window.location.href = "/"}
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
               Back
           </Button>
            <Button
              variant="contained"
              disabled={files.length === 0}
              onClick={() => setStep(2)} 
              className="invoice-upload-button"
            >
              Next
            </Button>
          </Stack>
        </>
      )}

      {step === 2 && (
        <Box className="invoice-upload-step2">
          <Button
            variant="outlined"
            onClick={() => setPatientDialogOpen(true)}
            className="invoice-upload-patient-button"
          >
            {selectedPatient ? `${selectedPatient.vorname} ${selectedPatient.nachname}` : "Select patient"}
          </Button>

          {selectedPatient && (
            <Box className="invoice-upload-formfields">
              <TextField
                label="Date"
                type="date"
                fullWidth
                InputLabelProps={{ shrink: true }}
                className="invoice-upload-textfield"
                value={date}
                onChange={e => setDate(e.target.value)}
              />

              <Stack direction="row" spacing={2} justifyContent="center" className="invoice-upload-buttonrow">
                <Button variant="outlined" onClick={() => setStep(1)} className="invoice-upload-button">Back</Button>
                <Button
                  variant="contained"
                  onClick={handleUpload}
                  disabled={files.length === 0 || !selectedPatient}
                  className="invoice-upload-button"
                >
                  Upload
                </Button>
              </Stack>
            </Box>
          )}
        </Box>
      )}

      <Dialog open={patientDialogOpen} onClose={() => setPatientDialogOpen(false)} className="invoice-upload-dialog">
        <DialogTitle>Select patient</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            placeholder="Search patient"
            value={patientSearch}
            onChange={e => setPatientSearch(e.target.value)}
            className="invoice-upload-textfield"
          />
          <List>
            {patientStore.patients
              .filter(p =>
                `${p.vorname} ${p.nachname}`.toLowerCase().includes(patientSearch.toLowerCase())
              )
              .map(p => (
                <ListItem key={p.id} disablePadding>
                  <ListItemButton
                    selected={selectedPatient && selectedPatient.id === p.id}
                    onClick={() => handlePatientSelect(p)}
                  >
                    <ListItemText primary={`${p.vorname} ${p.nachname} (${p.versicherungsNummer})`} />
                  </ListItemButton>
                </ListItem>
              ))}
          </List>
        </DialogContent>
      </Dialog>

      {status && (
        <Alert
          severity={status === "Upload successful!" ? "success" : "error"}
          className={status === "Upload successful!" ? "invoice-alert-success" : "invoice-alert-error"}
          sx={{ mt: 3 }}
        >
          {status}
        </Alert>
      )}

    </Box>
  );
}