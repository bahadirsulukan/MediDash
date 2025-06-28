import React, { useState } from "react";
import "./Rechnungliste.css";
import {
  Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, IconButton, TextField, Dialog, DialogTitle, DialogContent, DialogActions, Button, Alert
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import InputAdornment from "@mui/material/InputAdornment";
import { useInvoices } from "../context/InvoicesContext";
import patientStore from "../data/PatientStore";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate } from "react-router-dom";

export default function RechnungList() {
  const { invoices, deleteInvoice } = useInvoices();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [patientDialogOpen, setPatientDialogOpen] = useState(true);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [patientSearch, setPatientSearch] = useState("");
  const [statusMsg, setStatusMsg] = useState("");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedForDeleteId, setSelectedForDeleteId] = useState(null);

  const handlePatientSelect = (patient) => {
    setSelectedPatient(patient);
    setPatientDialogOpen(false);
    setStatusMsg("");
  };

  const filteredInvoices = invoices.filter(inv =>
    (!search || inv.name.toLowerCase().includes(search.toLowerCase())) &&
    selectedPatient && inv.patientVersNr === selectedPatient.versicherungsNummer
  );

  const handleDelete = () => {
    if (selectedForDeleteId) {
      deleteInvoice(selectedForDeleteId);
      setSelectedForDeleteId(null);
      setDeleteDialogOpen(false);
    }
  };

  const openPdfFromBase64 = (base64) => {
    const byteCharacters = atob(base64.split(',')[1]);
    const byteNumbers = Array.from(byteCharacters, c => c.charCodeAt(0));
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: 'application/pdf' });
    const blobUrl = URL.createObjectURL(blob);
    window.open(blobUrl, "_blank");
  };

  return (
    <Box className="invoice-list-page">
      <Dialog open={patientDialogOpen} classes={{ paper: "invoice-dialog-paper" }}>
        <DialogTitle className="invoice-dialog-title">Patient auswählen</DialogTitle>
        <DialogContent className="invoice-dialog-content">
          <TextField
            fullWidth
            placeholder="Patient suchen"
            value={patientSearch}
            onChange={(e) => setPatientSearch(e.target.value)}
            sx={{ mb: 2 }}
            className="invoice-dialog-searchfield"
          />
          {patientStore.patients
            .filter(p =>
              `${p.vorname} ${p.nachname}`.toLowerCase().includes(patientSearch.toLowerCase())
            )
            .map((p) => (
              <Box key={p.id}>
                <TextField
                  fullWidth
                  value={`${p.vorname} ${p.nachname}`}
                  onClick={() => handlePatientSelect(p)}
                  sx={{ mb: 1 }}
                  InputProps={{ readOnly: true }}
                  className="invoice-patient-choice"
                />
              </Box>
            ))}
          <Box sx={{ mt: 2, display: "flex", justifyContent: "center" }}>
            <Button variant="outlined" onClick={() => navigate("/rechnung-upload")}>Zu Rechnungs-Upload</Button>
          </Box>
        </DialogContent>
      </Dialog>

      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)} classes={{ paper: "invoice-dialog-paper" }}>
        <DialogTitle className="invoice-dialog-title">Rechnung löschen</DialogTitle>
        <DialogContent className="invoice-dialog-content">
          Möchten Sie diese Rechnung wirklich löschen? Diese Aktion kann nicht rückgängig gemacht werden.
        </DialogContent>
        <DialogActions className="invoice-dialog-actions p-20">
          <Button onClick={() => setDeleteDialogOpen(false)}>Abbrechen</Button>
          <Button variant="contained" color="error" onClick={handleDelete} className="invoice-btn-delete">
            Löschen
          </Button>
        </DialogActions>
      </Dialog>

      {selectedPatient && (
        <Box className="invoice-list-wrapper">
          <Typography variant="h5" fontWeight={700} align="center" mb={3} className="invoice-title">
            Rechnungen von {selectedPatient.vorname} {selectedPatient.nachname}
          </Typography>

          <Box sx={{ display: "flex", justifyContent: "center", mb: 3 }}>
            <TextField
              className="invoice-list-searchfield"
              placeholder="Datei suchen"
              size="small"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              variant="outlined"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: "#1ccfcf" }} />
                  </InputAdornment>
                ),
              }}
            />
          </Box>

          <TableContainer component={Paper} className="invoice-list-tablecontainer">
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Versicherungsnummer</TableCell>
                  <TableCell>Datum</TableCell>
                  <TableCell>PDF</TableCell>
                  <TableCell>Löschen</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredInvoices.map((inv) => (
                  <TableRow key={inv.id}>
                    <TableCell
                      className="invoice-pdf-link"
                      onClick={() => openPdfFromBase64(inv.url)}
                    >
                      {inv.name}
                    </TableCell>
                    <TableCell>{inv.patientVersNr}</TableCell>
                    <TableCell>{new Date(inv.date).toLocaleDateString("de-DE")}</TableCell>
                    <TableCell>
                      <IconButton onClick={() => openPdfFromBase64(inv.url)} color="primary">
                        <PictureAsPdfIcon />
                      </IconButton>
                    </TableCell>
                    <TableCell>
                      <IconButton
                        onClick={() => {
                          setSelectedForDeleteId(inv.id);
                          setDeleteDialogOpen(true);
                        }}
                        color="error"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      )}
    </Box>
  );
}
