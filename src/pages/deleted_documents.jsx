import React, { useState } from "react";
import {
  Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, IconButton, Tooltip, Button, Dialog, DialogTitle, DialogContent, DialogActions
} from "@mui/material";
import RestoreIcon from "@mui/icons-material/Restore";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CloseIcon from "@mui/icons-material/Close"; // Import ergänzen
import { useDocuments } from "../context/DocumentsContext";
import "./document_list.css";
import "./deleted_document.css";
import SearchField from "../components/searchField";
import Stack from "@mui/material/Stack";
import { useLocation, useNavigate } from "react-router-dom";
import patientStore from "../data/PatientStore";

function getComparator(order, orderBy) {
  return (a, b) => {
    if (!a[orderBy] && !b[orderBy]) return 0;
    if (!a[orderBy]) return 1;
    if (!b[orderBy]) return -1;
    if (orderBy === "date") {
      return order === "asc"
        ? new Date(a.date) - new Date(b.date)
        : new Date(b.date) - new Date(a.date);
    }
    return order === "asc"
      ? (a[orderBy] || "").localeCompare(b[orderBy] || "")
      : (b[orderBy] || "").localeCompare(a[orderBy] || "");
  };
}

export default function DeletedDocuments() {
  const { deletedDocuments, restoreDocument } = useDocuments();
  const [search, setSearch] = useState("");
  const [orderBy, setOrderBy] = useState("date");
  const [order, setOrder] = useState("desc");
  const [openDoc, setOpenDoc] = useState(null);
  const [confirmRestoreDoc, setConfirmRestoreDoc] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Patienten-ID aus State ODER Query holen
  const params = new URLSearchParams(location.search);
  const patientIdFromQuery = params.get("patientId");
  const patientIdFromState = location.state?.patientId;
  const patientId = patientIdFromState || patientIdFromQuery;

  if (!patientId) {
    return (
      <Box className="document-list-page">
        <Typography variant="h5" color="error" align="center" mt={5}>
          Kein Patient ausgewählt. Bitte wählen Sie einen Patienten aus der Dokumentenliste.
        </Typography>
      </Box>
    );
  }

  const allowedSortFields = ["name", "docType", "date"];
  const safeOrderBy = allowedSortFields.includes(orderBy) ? orderBy : "date";
  const filteredDocs = deletedDocuments
    .filter(doc => doc.patientId === patientId)
    .filter(doc =>
      (doc.name || "").toLowerCase().includes(search.toLowerCase()) ||
      (doc.docType || "").toLowerCase().includes(search.toLowerCase()) ||
      (doc.patient || "").toLowerCase().includes(search.toLowerCase())
    )
    .sort(getComparator(order, safeOrderBy));

  const handleRowClick = (doc) => {
    setOpenDoc(doc);
    // Kein navigate hier!
  };

  const patient = patientStore.patients.find(p => p.id === patientId);

  return (
    <Box className="document-list-page" sx={{ position: "relative" }}>
      {/* Zurück-Icon */}
      <Box
        sx={{
          position: "absolute",
          top: 24,
          right: 24,
          zIndex: 10,
        }}
      >
        <Tooltip title="Zurück zur Dokumentenliste">
          <IconButton
            color="primary"
            onClick={() => {
              const lastId = localStorage.getItem("lastPatientId");
              if (lastId) {
                navigate(`/documents?patientId=${lastId}`);
              } else {
                navigate("/documents");
              }
            }}
            size="large"
          >
            <ArrowBackIcon />
          </IconButton>
        </Tooltip>
      </Box>
      <Typography
        variant="h4"
        style={{ color: "#169da7" }}
        fontWeight={700}
        mb={0}
        align="center"
      >
        Gelöschte Dokumente
      </Typography>
      <Typography
        variant="h6"
        color="text.secondary"
        align="center"
        mb={2}
      >
        {patient ? `(${patient.vorname} ${patient.nachname})` : ""}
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
                  onClick={() => { setOrderBy("name"); setOrder(orderBy === "name" && order === "asc" ? "desc" : "asc"); }}
                  sx={{ fontWeight: 700, fontSize: "1rem", color: "primary.main", textTransform: "none" }}
                >
                  Name {orderBy === "name" ? (order === "asc" ? "▲" : "▼") : ""}
                </Button>
              </TableCell>
              <TableCell sx={{ fontWeight: 700, fontSize: "1rem", color: "primary.main" }}>
                <Button
                  onClick={() => { setOrderBy("docType"); setOrder(orderBy === "docType" && order === "asc" ? "desc" : "asc"); }}
                  sx={{ fontWeight: 700, fontSize: "1rem", color: "primary.main", textTransform: "none" }}
                >
                  Typ {orderBy === "docType" ? (order === "asc" ? "▲" : "▼") : ""}
                </Button>
              </TableCell>
              <TableCell sx={{ fontWeight: 700, fontSize: "1rem", color: "primary.main" }}>
                Patient
              </TableCell>
              <TableCell sx={{ fontWeight: 700, fontSize: "1rem", color: "primary.main" }}>
                <Button
                  onClick={() => { setOrderBy("date"); setOrder(orderBy === "date" && order === "asc" ? "desc" : "asc"); }}
                  sx={{ fontWeight: 700, fontSize: "1rem", color: "primary.main", textTransform: "none" }}
                >
                  Datum {orderBy === "date" ? (order === "asc" ? "▲" : "▼") : ""}
                </Button>
              </TableCell>
              <TableCell align="right" sx={{ fontWeight: 700, fontSize: "1rem", color: "primary.main" }}>
                <Typography color="primary" fontWeight={700} fontSize="1rem">
                  Aktionen
                </Typography>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredDocs.map((doc) => (
              <TableRow
                key={doc.id}
                hover
                style={{ cursor: "pointer" }}
                onClick={() => handleRowClick(doc)}
              >
                <TableCell>{doc.name}</TableCell>
                <TableCell>{doc.docType}</TableCell>
                <TableCell>{doc.patient}</TableCell>
                <TableCell>
                  {doc.date
                    ? new Date(doc.date).toLocaleString("de-DE")
                    : ""}
                </TableCell>
                <TableCell align="right" onClick={e => e.stopPropagation()}>
                  <Tooltip title="Wiederherstellen">
                    <IconButton
                      color="primary"
                      className="restore-btn"
                      onClick={() => setConfirmRestoreDoc(doc)}
                    >
                      <RestoreIcon />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
            {filteredDocs.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  Keine gelöschten Dokumente vorhanden.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Dokument-Detail-Dialog */}
      <Dialog open={!!openDoc} onClose={() => {
          setOpenDoc(null);
          navigate(`/deleted-documents?patientId=${openDoc?.patientId}`);
        }} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", pr: 6 }}>
          <span>Dokumentdetails</span>
          <span>
            <IconButton
              aria-label="restore"
              className="dialog-restore-btn"
              onClick={() => {
                restoreDocument(openDoc.id);
                setOpenDoc(null);
              }}
              sx={{ mr: 1 }}
            >
              <RestoreIcon />
            </IconButton>
            <IconButton
              aria-label="close"
              onClick={() => {
                setOpenDoc(null);
              }}
            >
              <CloseIcon />
            </IconButton>
          </span>
        </DialogTitle>
        <DialogContent dividers>
          {openDoc && (
            <div>
              <p><b>Name:</b> {openDoc.name}</p>
              <p><b>Typ:</b> {openDoc.docType}</p>
              <p><b>Patient:</b> {openDoc.patient}</p>
              <p><b>Datum:</b> {openDoc.date ? new Date(openDoc.date).toLocaleString("de-DE") : ""}</p>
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
          <Button
            onClick={() => {
              setOpenDoc(null);
            }}
            color="primary"
          >
            Abbrechen
          </Button>
        </DialogActions>
      </Dialog>

      {/* Wiederherstellungs-Bestätigungs-Dialog */}
      <Dialog
        open={!!confirmRestoreDoc}
        onClose={() => setConfirmRestoreDoc(null)}
        PaperProps={{
          sx: { borderRadius: 4 }
        }}
      >
        <DialogTitle>Dokument wiederherstellen?</DialogTitle>
        <DialogContent>
          <div>
            Möchten Sie das Dokument <b>{confirmRestoreDoc?.name}</b> wirklich wiederherstellen?
            <br />
            <span style={{ color: "#11838b", fontSize: "0.98em", display: "block", marginTop: 12 }}>
              Das Dokument wird zurück in die normale Dokumentenliste verschoben.
            </span>
          </div>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmRestoreDoc(null)} color="primary" className="dialog-cancel-btn">
            Abbrechen
          </Button>
          <Button
            onClick={() => {
              restoreDocument(confirmRestoreDoc.id);
              setConfirmRestoreDoc(null);
            }}
            color="primary"
            variant="contained"
          >
            Wiederherstellen
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}