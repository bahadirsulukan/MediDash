import React, { useState } from "react";
import "./Rechnungliste.css";
import {
  Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, IconButton, TextField, Dialog, DialogTitle, DialogContent, DialogActions, Button
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import InputAdornment from "@mui/material/InputAdornment";
import { useInvoices } from "../context/InvoicesContext";
import patientStore from "../data/PatientStore";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { useNavigate } from "react-router-dom";

export default function RechnungList() {
  const { invoices, deleteInvoice } = useInvoices();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [patientDialogOpen, setPatientDialogOpen] = useState(true);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [patientSearch, setPatientSearch] = useState("");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedForDeleteId, setSelectedForDeleteId] = useState(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editInvoice, setEditInvoice] = useState(null);
  const [editName, setEditName] = useState("");
  const [editDate, setEditDate] = useState("");

  const handlePatientSelect = (patient) => {
    setSelectedPatient(patient);
    setPatientDialogOpen(false);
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

  const handleEditClick = (inv) => {
    setEditInvoice(inv);
    setEditName(inv.name);
    setEditDate(inv.date);
    setEditDialogOpen(true);
  };

  const handleEditSave = () => {
    if (editInvoice) {
      editInvoice.name = editName;
      editInvoice.date = editDate;
      setEditDialogOpen(false);
    }
  };

  return (
    <Box className="invoice-list-page ">
      <Dialog
        open={patientDialogOpen}
        onClose={() => {
          setPatientDialogOpen(false);
          navigate("/"); // Zur Dashboard-Seite weiterleiten
        }}
        fullWidth
        maxWidth="md"
        classes={{ paper: "invoice-dialog-paper" }}
      >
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
              <Box key={p.id} className="invoice-patient-choice-wrapper">
                <Typography onClick={() => handlePatientSelect(p)} className="invoice-patient-choice-text">
                  {`${p.vorname} ${p.nachname}`}
                </Typography>
              </Box>
            ))}
          <Box sx={{ mt: 2 }}>
            <Button
              onClick={() => navigate("/rechnung-upload")}
              className="invoice-to-upload-button"
            >
              Zu Rechnungs-Upload
            </Button>
          </Box>
        </DialogContent>
      </Dialog>

      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        classes={{ paper: "invoice-dialog-paper" }}
      >
        <DialogTitle className="invoice-dialog-title">Rechnung löschen</DialogTitle>
        <DialogContent className="invoice-dialog-content">
          Möchten Sie diese Rechnung wirklich löschen? Diese Aktion kann nicht rückgängig gemacht werden.
        </DialogContent>
        <DialogActions className="invoice-dialog-actions">
          <Button onClick={() => setDeleteDialogOpen(false)}>Abbrechen</Button>
          <Button variant="contained" color="error" onClick={handleDelete} className="invoice-btn-delete">
            Löschen
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={editDialogOpen}
        onClose={() => setEditDialogOpen(false)}
        classes={{ paper: "invoice-dialog-paper" }}
      >
        <DialogTitle className="invoice-dialog-title">Rechnung bearbeiten</DialogTitle>
        <DialogContent className="invoice-dialog-content">
          <TextField
            fullWidth
            label="Dateiname"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            className="invoice-edit-field"
          />
          <TextField
            fullWidth
            label="Datum"
            type="date"
            value={editDate}
            onChange={(e) => setEditDate(e.target.value)}
            className="invoice-edit-field"
            InputLabelProps={{ shrink: true }}
          />
        </DialogContent>
        <DialogActions className="invoice-dialog-actions">
          <Button onClick={() => setEditDialogOpen(false)}>Abbrechen</Button>
          <Button variant="contained" onClick={handleEditSave} className="invoice-btn-edit">
            Speichern
          </Button>
        </DialogActions>
      </Dialog>

      {selectedPatient && (
        <>
          <Typography variant="h5" fontWeight={700} align="center" mb={3} color="#1ccfcf">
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
                  <TableCell><strong className="pg">NAME</strong></TableCell>
                  <TableCell><strong className="pg">Versicherungsnummer</strong></TableCell>
                  <TableCell><strong className="pg">DATUM</strong></TableCell>
                  <TableCell></TableCell>
                  <TableCell></TableCell>
                  <TableCell></TableCell>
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
                        <PictureAsPdfIcon className="invoice-pdf-icon" />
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
                    <TableCell>
                      <IconButton onClick={() => handleEditClick(inv)}>
                        <EditIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
                
              </TableBody>
            </Table>
          </TableContainer>
          <Box className="invoice-list-bottom-buttons">
          <Button
            variant="outlined"
            onClick={() => window.location.reload()}
            className="invoice-list-reload-button"
          >
            Liste neu laden
          </Button>
          <Button
            variant="contained"
            onClick={() => navigate("/rechnung-upload")}
            className="invoice-upload-link-button"
          >
            Zum Upload
          </Button>
        </Box>
      </>
        
      )}
    </Box>
  );
}
