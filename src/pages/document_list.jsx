import React, { useState } from "react";
import "./document_list.css";
import {
  Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, IconButton, Button, TextField, Stack, Dialog, DialogTitle, DialogContent, DialogActions, List, ListItem, ListItemButton, ListItemText
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import SearchIcon from "@mui/icons-material/Search";
import InputAdornment from "@mui/material/InputAdornment";
import { useDocuments } from "../context/DocumentsContext";
import patientStore from "../data/PatientStore"; // Importiere PatientStore

export default function DocumentList() {
  const { documents, deleteDocument } = useDocuments();
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("date");
  const [sortDir, setSortDir] = useState("desc");
  const [deleteIdx, setDeleteIdx] = useState(null);
  const [patientDialogOpen, setPatientDialogOpen] = useState(true); // Dialog beim Start offen
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [patientSearch, setPatientSearch] = useState("");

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

  return (
    <Box className="document-list-page">
      {/* Patientenauswahl-Dialog */}
      <Dialog open={patientDialogOpen} onClose={() => {}}>
        <DialogTitle>Patient auswählen</DialogTitle>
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
        <TextField
          className="document-list-searchfield"
          placeholder="Datei suchen"
          size="small"
          value={search}
          onChange={e => setSearch(e.target.value)}
          variant="outlined"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: "#1ccfcf" }} />
              </InputAdornment>
            ),
          }}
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
              <TableRow key={idx}>
                <TableCell>{doc.name}</TableCell>
                <TableCell>{doc.docType}</TableCell>
                <TableCell>{doc.patient}</TableCell>
                <TableCell>
                  {doc.date ? new Date(doc.date).toLocaleString("de-DE") : ""}
                </TableCell>
                <TableCell>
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

      {/* Bestätigungsdialog */}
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
              deleteDocument(deleteIdx);
              setDeleteIdx(null);
            }}
            color="error"
            variant="contained"
          >
            Löschen
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}