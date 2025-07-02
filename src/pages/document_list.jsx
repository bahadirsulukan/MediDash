import React, { useRef, useState, useEffect } from "react";
import "./document_list.css";
import {
  Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, IconButton, Button, TextField, Stack, Dialog, DialogTitle, DialogContent, DialogActions, List, ListItem, ListItemButton, ListItemText,
  MenuItem, FormControl, InputLabel, Select, Tooltip
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import SearchIcon from "@mui/icons-material/Search";
import InputAdornment from "@mui/material/InputAdornment";
import { useDocuments } from "../context/DocumentsContext";
import patientStore from "../data/PatientStore";
import { useNavigate, useLocation } from "react-router-dom";
import CloseIcon from "@mui/icons-material/Close";
import Autocomplete from "@mui/material/Autocomplete";
import DeleteSweepIcon from "@mui/icons-material/DeleteSweep";
import SearchField from "../components/searchField";

const DOKUMENT_TYPEN = [
  "Rezept", "Überweisung", "Laborbericht", "Sonstiges"
];

export default function DocumentList({ rightSidebarOpen }) {
  const { documents, deleteDocument } = useDocuments();
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("date");
  const [sortDir, setSortDir] = useState("desc");
  const [deleteIdx, setDeleteIdx] = useState(null);
  const [patientDialogOpen, setPatientDialogOpen] = useState(true);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [patientSearch, setPatientSearch] = useState("");
  const [openDoc, setOpenDoc] = useState(null);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editValues, setEditValues] = useState({});
  const navigate = useNavigate();
  const patientButtonRef = useRef(null);
  const deleteButtonRefs = useRef([]);

  // Beim Laden:
  const location = useLocation();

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
    const pid = location.state?.patientId;
    if (pid) {
      const patient = patientStore.patients.find(p => p.id === pid);
      if (patient) {
        setSelectedPatient(patient);
        setPatientDialogOpen(false);
      } else {
        setPatientDialogOpen(true);
      }
    } else {
      setPatientDialogOpen(true);
    }
  }, [location.state]);

  useEffect(() => {
    if (openDoc) {
      setEditValues({
        name: openDoc.name || "",
        docType: openDoc.docType || "",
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
      const originalExtension = openDoc.name.includes(".")
        ? openDoc.name.substring(openDoc.name.lastIndexOf("."))
        : "";
      let newName = editValues.name;
      if (!newName.toLowerCase().endsWith(originalExtension.toLowerCase())) {
        newName += originalExtension;
      }
      documents[idx] = {
        ...openDoc,
        ...editValues,
        name: newName,
        docType: editValues.docType || openDoc.docType,
        date: new Date(editValues.date).toISOString(),
      };
      // Falls du eine updateDocument-Funktion hast, nutze diese!
    }
    setOpenDoc(null);
    setEditMode(false);
  };

  // Wenn der Dialog geschlossen wird, Fokus vom Button entfernen
  useEffect(() => {
    if (!patientDialogOpen && patientButtonRef.current) {
      patientButtonRef.current.blur();
    }
  }, [patientDialogOpen]);

  return (
    <Box
      className={`document-list-page${rightSidebarOpen ? " with-right-sidebar" : ""}`}
      sx={{ position: "relative" }}
    >
      {/* Gelöschte Dokumente Icon ganz oben rechts */}
      <Box
        sx={{
          position: "absolute",
          top: 24,
          right: 24,
          zIndex: 10,
          display: "flex",
          flexDirection: "row",
          gap: 2,
        }}
      >
        <Tooltip title="Gelöschte Dokumente">
          <IconButton
            color="primary"
            onClick={() => {
              if (selectedPatient) {
                navigate("/deleted-documents", { state: { patientId: selectedPatient.id } });
              } else {
                navigate("/deleted-documents");
              }
            }}
            size="large"
          >
            <DeleteSweepIcon />
          </IconButton>
        </Tooltip>
      </Box>

      {/* Patientenauswahl-Dialog */}
      <Dialog
        open={patientDialogOpen}
        onClose={() => {
          setPatientDialogOpen(false);
          navigate(-1);
        }}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            minWidth: 550,
            maxWidth: 770,
            minHeight: 440,
            maxHeight: "95vh", // statt 90vh
            borderRadius: 4,
          }
        }}
      >
        <DialogTitle>Patient auswählen</DialogTitle>
        <DialogContent sx={{ pb: 3, pt: 2, maxHeight: "70vh", overflow: "auto" }}>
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
                      setSelectedPatient(p); // <--- vollständiges Objekt!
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
        variant="h4"
        style={{ color: "#169da7" }}
        fontWeight={700}
        mb={0}
        align="center"
      >
        Dokumente {selectedPatient ? `von ${selectedPatient.vorname} ${selectedPatient.nachname}` : ""}
      </Typography>
      <Stack direction="row" justifyContent="center" sx={{ mb: 5, mt: 2 }}>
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
              <TableCell sx={{ fontWeight: 700, fontSize: "1rem", color: "primary.main" }}>
                <Button
                  onClick={() => {
                    setSortBy("name");
                    setSortDir(sortBy === "name" && sortDir === "asc" ? "desc" : "asc");
                  }}
                  sx={{ fontWeight: 700, fontSize: "1rem", color: "primary.main", textTransform: "none" }}
                >
                  Name {sortBy === "name" ? (sortDir === "asc" ? "▲" : "▼") : ""}
                </Button>
              </TableCell>
              <TableCell sx={{ fontWeight: 700, fontSize: "1rem", color: "primary.main" }}>
                <Button
                  onClick={() => {
                    setSortBy("docType");
                    setSortDir(sortBy === "docType" && sortDir === "asc" ? "desc" : "asc");
                  }}
                  sx={{ fontWeight: 700, fontSize: "1rem", color: "primary.main", textTransform: "none" }}
                >
                  Typ {sortBy === "docType" ? (sortDir === "asc" ? "▲" : "▼") : ""}
                </Button>
              </TableCell>
              <TableCell sx={{ fontWeight: 700, fontSize: "1rem", color: "primary.main" }}>
                Patient
              </TableCell>
              <TableCell sx={{ fontWeight: 700, fontSize: "1rem", color: "primary.main" }}>
                <Button
                  onClick={() => {
                    setSortBy("date");
                    setSortDir(sortBy === "date" && sortDir === "asc" ? "desc" : "asc");
                  }}
                  sx={{ fontWeight: 700, fontSize: "1rem", color: "primary.main", textTransform: "none" }}
                >
                  Datum {sortBy === "date" ? (sortDir === "asc" ? "▲" : "▼") : ""}
                </Button>
              </TableCell>
              <TableCell align="right" sx={{ fontWeight: 700, fontSize: "1rem", color: "primary.main" }}>
                Aktion
              </TableCell>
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
                <TableCell onClick={e => e.stopPropagation()} align="right">
                  <IconButton
                    color="error"
                    onClick={() => {
                      setDeleteIdx(idx); // Öffnet den Bestätigungsdialog für dieses Dokument
                      if (deleteButtonRefs.current[idx]) {
                        deleteButtonRefs.current[idx].blur();
                      }
                    }}
                    ref={el => deleteButtonRefs.current[idx] = el}
                  >
                    <DeleteIcon style={{ color: "#da0f0f" }}/>
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
            {filteredDocs.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  Keine Dokumente vorhanden.
                </TableCell>
              </TableRow>
            )}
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
        PaperProps={{
          sx: {
            borderRadius: 4 // z.B. 4, 8 oder 16 für mehr Rundung
          }
        }}
      >
        <DialogTitle>Dokument löschen?</DialogTitle>
        <DialogContent>
          <div>
            Möchten Sie dieses Dokument wirklich löschen?
            <br />
            <span style={{ color: "#11838b", fontSize: "0.98em", display: "block", marginTop: 12 }}>
              Hinweis: Gelöschte Dokumente werden nach 30 Tagen automatisch endgültig entfernt.
            </span>
          </div>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteIdx(null)} color="primary" className="dialog-cancel-btn">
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

      {/* Patient wechseln und Dokument scannen Button */}
      <Box
        sx={{
          position: "absolute",
          right: 32,
          bottom: 16,
          zIndex: 20,
          display: "flex",
          flexDirection: "row",
          gap: 2,
        }}
      >
        <Button
          variant="outlined"
          color="primary"
          onClick={() => setPatientDialogOpen(true)}
          sx={{
            fontWeight: 600,
            borderColor: "primary.main",
            color: "primary.main",
            borderRadius: 2, // <--- Rundung hinzugefügt
            '&:hover': {
              borderColor: "primary.main",
              backgroundColor: "rgba(17, 131, 139, 0.04)",
            }
          }}
          ref={patientButtonRef}
        >
          Patient wechseln
        </Button>
        <Button
          variant="outlined"
          color="primary"
          onClick={() => navigate("/document-upload")}
          sx={{
            fontWeight: 600,
            borderColor: "primary.main",
            color: "primary.main",
            borderRadius: 2, // <--- Rundung hinzugefügt
            '&:hover': {
              borderColor: "primary.main",
              backgroundColor: "rgba(17, 131, 139, 0.04)",
            }
          }}
        >
          Dokument hochladen
        </Button>
      </Box>
    </Box>
  );
}