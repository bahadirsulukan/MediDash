import React, { useState } from "react";
import {
  Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, IconButton, Tooltip, TextField, InputAdornment
} from "@mui/material";
import RestoreIcon from "@mui/icons-material/Restore";
import SearchIcon from "@mui/icons-material/Search";
import { useDocuments } from "../context/DocumentsContext";
import "./document_list.css";

export default function DeletedDocuments() {
  const { deletedDocuments, restoreDocument } = useDocuments();
  const [search, setSearch] = useState("");

  const filteredDocs = deletedDocuments.filter(doc =>
    (doc.name || "").toLowerCase().includes(search.toLowerCase()) ||
    (doc.docType || "").toLowerCase().includes(search.toLowerCase()) ||
    (doc.patient || "").toLowerCase().includes(search.toLowerCase())
  );

  const lastDeleted = deletedDocuments[deletedDocuments.length - 1];

  return (
    <Box className="document-list-page">
      {lastDeleted && (
        <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 1 }}>
          <Tooltip title={`Letztes Dokument wiederherstellen: ${lastDeleted.name}`}>
            <IconButton
              color="primary"
              className="restore-btn"
              onClick={() => restoreDocument(lastDeleted.id)}
              sx={{ fontSize: 32 }}
            >
              <RestoreIcon sx={{ fontSize: 32 }} />
            </IconButton>
          </Tooltip>
        </Box>
      )}
      <Typography
        variant="h5"
        color="primary"
        fontWeight={700}
        mb={0}
        align="center"
      >
        Gelöschte Dokumente
      </Typography>
      <Box className="document-list-searchbar">
        <TextField
          className="document-list-search"
          size="small"
          placeholder="Datei suchen"
          value={search}
          onChange={e => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
            disableUnderline: true,
          }}
          variant="standard"
          sx={{
            width: "100%",
            maxWidth: 500,
            fontSize: "1.2rem",
            "& .MuiInputBase-root": {
              height: "56px",
              borderRadius: "16px",
            },
            "& input": {
              fontSize: "1.2rem",
              padding: "1rem 1.2rem",
            },
          }}
        />
      </Box>
      <TableContainer component={Paper} className="document-list-tablecontainer">
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Typ</TableCell>
              <TableCell>Patient</TableCell>
              <TableCell>Datum</TableCell>
              <TableCell align="right">Aktionen</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredDocs.map((doc) => (
              <TableRow key={doc.id}>
                <TableCell>{doc.name}</TableCell>
                <TableCell>{doc.docType}</TableCell>
                <TableCell>{doc.patient}</TableCell>
                <TableCell>
                  {doc.date
                    ? new Date(doc.date).toLocaleString("de-DE")
                    : ""}
                </TableCell>
                <TableCell align="right">
                  <Tooltip title="Wiederherstellen">
                    <IconButton
                      color="primary"
                      className="restore-btn"
                      onClick={() => restoreDocument(doc.id)}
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
    </Box>
  );
}