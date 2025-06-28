import React, { useState, useEffect } from "react";
import "./document_list.css";
import {
  Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, IconButton, Button, TextField, Stack, Dialog, DialogTitle, DialogContent, DialogActions, List, ListItem, ListItemButton, ListItemText,
  MenuItem, FormControl, InputLabel, Select, Tooltip // Tooltip hier ergänzen
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import SearchIcon from "@mui/icons-material/Search";
import InputAdornment from "@mui/material/InputAdornment";
import { useDocuments } from "../context/DocumentsContext";
import patientStore from "../data/PatientStore"; // Importiere PatientStore
import { useNavigate } from "react-router-dom";
import CloseIcon from "@mui/icons-material/Close";
import Autocomplete from "@mui/material/Autocomplete";
import DeleteSweepIcon from "@mui/icons-material/DeleteSweep";
import SearchField from "../components/searchField";

const DOKUMENT_TYPEN = [
  "Rezept", "Überweisung", "Laborbericht", "Sonstiges"
];

export default function DocumentList() {
  const { documents, deleteDocument } = useDocuments();
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("date");
  const [sortDir, setSortDir] = useState("desc");
  const [deleteIdx, setDeleteIdx] = useState(null);
  const [patientDialogOpen, setPatientDialogOpen] = useState(true); // Dialog beim Start offen
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [patientSearch, setPatientSearch] = useState("");
  const [openDoc, setOpenDoc] = useState(null);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editValues, setEditValues] = useState({});
  const navigate = useNavigate();

  // Nur Dokumente des gewählten Patienten anzeigen
  const patientDocs = selectedPatient
    ? documents.filter(doc => doc.patientId === selectedPatient.id)
    : [];

  const sortedDocs = [...patientDocs].sort((a, b) => {
    if (sortBy === "name") return sortDir === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
    if (sortBy === "date") return sortDir === "asc"
      ? new Date(a.date) - new Date(b.date)
      : new Date(b.date) - new Date(a.date);
    if (sortBy === "docType") return sortDir === "asc" ? a.docType.localeCompare(b.docType) : b.docType.localeCompare(a.docType);
    if (sortBy === "patient") return sortDir === "asc" ? a.patient.localeCompare(b.patient) : b.patient.localeCompare(a.patient);
    return 0;
  });

  const filteredDocs = sortedDocs.filter(doc =>
    doc.name.toLowerCase().includes(search.toLowerCase()) ||
    doc.docType.toLowerCase().includes(search.toLowerCase()) ||
    (doc.patient || "").toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    if (openDoc) {
      setEditValues({
        name: openDoc.name || "",
        docType: openDoc.docType || "", // <-- immer setzen!
        patient: openDoc.patient || "",
        patientId: openDoc.patientId || "",
        date: openDoc.date ? new Date(openDoc.date).toISOString().slice(0, 16) : "",
      });
      setEditMode(false);
    }
  }, [openDoc]);

  const handleEditChange = (field, value) => {
    setEditValues(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveEdit = () => {
    const idx = documents.findIndex(doc => doc === openDoc);
    if (idx !== -1) {
      // Ursprüngliche Dateiendung extrahieren
      const originalExtension = openDoc.name.includes(".")
        ? openDoc.name.substring(openDoc.name.lastIndexOf("."))
        : "";

      // Prüfen, ob der neue Name eine Endung hat
      let newName = editValues.name;
      if (!newName.toLowerCase().endsWith(originalExtension.toLowerCase())) {
        newName += originalExtension;
      }

      documents[idx] = {
        ...openDoc,
        ...editValues,
        name: newName, // Name ggf. mit Endung
        docType: editValues.docType || openDoc.docType,
        date: new Date(editValues.date).toISOString(),
      };
      // Falls du eine updateDocument-Funktion hast, nutze diese!
    }
    setOpenDoc(null);
    setEditMode(false);
  };

  return (
    <Box className="document-list-page">
      {/* Patientenauswahl-Dialog */}
      <Dialog
        open={patientDialogOpen}
        onClose={() => {
          setPatientDialogOpen(false);
          navigate("/"); // Zur Dashboard-Seite weiterleiten
        }}
        maxWidth="sm" // z.B. "md" für größer
        fullWidth
        PaperProps={{
          sx: {
            minWidth: 400,   // Mindestbreite
            maxWidth: 600,   // Maximale Breite
            borderRadius: 4, // Optional: etwas größere Ecken
          }
        }}
      >
        <DialogTitle>Patient auswählen</DialogTitle>
        <DialogContent sx={{ pb: 3, pt: 2 }}> {/* Mehr Padding unten und oben */}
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
                    selected={selectedPatient && selectedPatient.id === p.id}
                    onClick={() => {
                      setSelectedPatient({ id: p.id, name: `${p.vorname} ${p.nachname}` });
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

      <Typography
        variant="h5"
        color="primary"
        fontWeight={700}
        mb={0}
        align="center"
      >
        Dokumente {selectedPatient ? `von ${selectedPatient.name}` : ""}
      </Typography>
      <Stack direction="row" justifyContent="center" sx={{ mb: 2, mt: -2 }}>
        <SearchField
          placeholder="Datei suchen"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </Stack>
      <TableContainer component={Paper} className="document-list-tablecontainer">
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>
                <Button
                  onClick={() => {
                    setSortBy("name");
                    setSortDir(sortBy === "name" && sortDir === "asc" ? "desc" : "asc");
                  }}
                >
                  Name {sortBy === "name" ? (sortDir === "asc" ? "▲" : "▼") : ""}
                </Button>
              </TableCell>
              <TableCell>
                <Button
                  onClick={() => {
                    setSortBy("docType");
                    setSortDir(sortBy === "docType" && sortDir === "asc" ? "desc" : "asc");
                  }}
                >
                  Typ {sortBy === "docType" ? (sortDir === "asc" ? "▲" : "▼") : ""}
                </Button>
              </TableCell>
              <TableCell>
                <Button
                  onClick={() => {
                    setSortBy("patient");
                    setSortDir(sortBy === "patient" && sortDir === "asc" ? "desc" : "asc");
                  }}
                >
                  Patient {sortBy === "patient" ? (sortDir === "asc" ? "▲" : "▼") : ""}
                </Button>
              </TableCell>
              <TableCell>
                <Button
                  onClick={() => {
                    setSortBy("date");
                    setSortDir(sortBy === "date" && sortDir === "asc" ? "desc" : "asc");
                  }}
                >
                  Datum {sortBy === "date" ? (sortDir === "asc" ? "▲" : "▼") : ""}
                </Button>
              </TableCell>
              <TableCell></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredDocs.map((doc, idx) => (
              <TableRow
                key={idx}
                hover
                style={{ cursor: "pointer" }}
                onClick={() => setOpenDoc(doc)}
              >
                <TableCell>{doc.name}</TableCell>
                <TableCell>{doc.docType}</TableCell>
                <TableCell>{doc.patient}</TableCell>
                <TableCell>
                  {doc.date ? new Date(doc.date).toLocaleString("de-DE") : ""}
                </TableCell>
                <TableCell
                  onClick={e => e.stopPropagation()} // verhindert, dass beim Löschen der Dialog aufgeht
                >
                  <IconButton
                    color="error"
                    onClick={() => setDeleteIdx(idx)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Dokument-Detail-Dialog */}
      <Dialog open={!!openDoc} onClose={() => setOpenDoc(null)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", pr: 6 }}>
          <span>Dokumentdetails</span>
          <span>
            <IconButton
              aria-label="delete"
              color="error"
              onClick={() => setConfirmDeleteOpen(true)}
              sx={{ mr: 1 }}
            >
              <DeleteIcon />
            </IconButton>
            <IconButton
              aria-label="close"
              onClick={() => setOpenDoc(null)}
            >
              <CloseIcon />
            </IconButton>
          </span>
        </DialogTitle>
        <DialogContent dividers>
          {openDoc && (
            <div>
              {editMode ? (
                <>
                  <TextField
                    label="Name"
                    value={editValues.name}
                    onChange={e => handleEditChange("name", e.target.value)}
                    fullWidth
                    sx={{ mb: 2 }}
                  />
                  {/* Dokument-Typ nur anzeigen, nicht bearbeitbar */}
                  <TextField
                    label="Typ"
                    value={editValues.docType}
                    fullWidth
                    sx={{ mb: 2 }}
                    InputProps={{
                      readOnly: true,
                    }}
                  />
                  <TextField
                    label="Datum"
                    type="datetime-local"
                    value={editValues.date}
                    onChange={e => handleEditChange("date", e.target.value)}
                    fullWidth
                    sx={{ mb: 2 }}
                  />
                  <Autocomplete
                    options={patientStore.patients}
                    getOptionLabel={p => `${p.vorname} ${p.nachname}`}
                    value={patientStore.patients.find(p => p.id === editValues.patientId) || null}
                    onChange={(_, newValue) => {
                      handleEditChange("patient", newValue ? `${newValue.vorname} ${newValue.nachname}` : "");
                      handleEditChange("patientId", newValue ? newValue.id : null);
                    }}
                    renderInput={params => <TextField {...params} label="Patient" fullWidth sx={{ mb: 2 }} />}
                  />
                </>
              ) : (
                <>
                  <p><b>Name:</b> {openDoc.name}</p>
                  <p><b>Typ:</b> {openDoc.docType}</p>
                  <p><b>Patient:</b> {openDoc.patient}</p>
                  <p><b>Datum:</b> {openDoc.date ? new Date(openDoc.date).toLocaleString("de-DE") : ""}</p>
                </>
              )}
              {openDoc.url && (
                <>
                  {openDoc.name.match(/\.(jpg|jpeg|png|gif)$/i) && (
                    <img
                      src={openDoc.url}
                      alt={openDoc.name}
                      style={{ maxWidth: "100%", maxHeight: 400, marginTop: 16, borderRadius: 8 }}
                    />
                  )}
                  {openDoc.name.match(/\.pdf$/i) && (
                    <iframe
                      src={openDoc.url}
                      title={openDoc.name}
                      style={{ width: "100%", height: 500, marginTop: 16, border: "none", borderRadius: 8 }}
                    />
                  )}
                </>
              )}
            </div>
          )}
        </DialogContent>
        <DialogActions>
          {editMode ? (
            <>
              <Button onClick={handleSaveEdit} color="primary" variant="contained">
                Speichern
              </Button>
              <Button onClick={() => setEditMode(false)} color="inherit">
                Abbrechen
              </Button>
            </>
          ) : (
            <Button onClick={() => setEditMode(true)} color="primary" variant="contained">
              Bearbeiten
            </Button>
          )}
        </DialogActions>
      </Dialog>

      {/* Bestätigungsdialog für Löschen im Detail-Dialog */}
      <Dialog
        open={confirmDeleteOpen}
        onClose={() => setConfirmDeleteOpen(false)}
      >
        <DialogTitle>Dokument löschen?</DialogTitle>
        <DialogContent>
          Möchten Sie dieses Dokument wirklich löschen? Diese Aktion kann nicht rückgängig gemacht werden.
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmDeleteOpen(false)} color="primary">
            Abbrechen
          </Button>
          <Button
            onClick={() => {
              if (openDoc) deleteDocument(openDoc.id);
              setConfirmDeleteOpen(false);
              setOpenDoc(null);
            }}
            color="error"
            variant="contained"
          >
            Löschen
          </Button>
        </DialogActions>
      </Dialog>

      {/* Bestätigungsdialog für das Löschen aus der Liste */}
      <Dialog
        open={deleteIdx !== null}
        onClose={() => setDeleteIdx(null)}
      >
        <DialogTitle>Dokument löschen?</DialogTitle>
        <DialogContent>
          Möchten Sie dieses Dokument wirklich löschen? Diese Aktion kann nicht rückgängig gemacht werden.
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteIdx(null)} color="primary">
            Abbrechen
          </Button>
          <Button
            onClick={() => {
              const doc = filteredDocs[deleteIdx];
              if (doc) deleteDocument(doc.id);
              setDeleteIdx(null);
            }}
            color="error"
            variant="contained"
          >
            Löschen
          </Button>
        </DialogActions>
      </Dialog>

      <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>
        <Tooltip title="Gelöschte Dokumente">
          <IconButton
            color="primary"
            onClick={() => navigate("/deleted-documents")}
            size="large"
          >
            <DeleteSweepIcon />
          </IconButton>
        </Tooltip>
      </Box>
    </Box>
  );
}