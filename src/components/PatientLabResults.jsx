import React from "react";
import labResultStore from "../data/LabResultStore";
import { Card, CardContent, Typography, Box, Chip } from "@mui/material";
import dayjs from "dayjs";

export default function PatientLabResults({ patientId }) {
  const results = labResultStore.labResults.filter(
    res => String(res.patientId) === String(patientId)
  );

  if (results.length === 0) {
    return (
      <Box sx={{ mt: 2 }}>
        <Typography variant="h6" color="text.secondary">
          Keine Laborergebnisse vorhanden.
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Laborergebnisse
      </Typography>
      {results.map(result => (
        <Card key={result.id} sx={{ mb: 2, background: "#f8f9fa" }}>
          <CardContent>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Typography variant="h6">{result.typ}</Typography>
              <Chip label={result.labor} color="primary" variant="outlined" />
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              Datum: {dayjs(result.datum).format("DD.MM.YYYY")}
            </Typography>
            {result.bemerkung && (
              <Typography variant="body2" sx={{ mb: 1 }}>
                <b>Bemerkung:</b> {result.bemerkung}
              </Typography>
            )}
            {result.status && (
              <Typography variant="body2" sx={{ mb: 1 }}>
                <b>Status:</b> {result.status}
              </Typography>
            )}
            {result.ergebnisse && Object.keys(result.ergebnisse).length > 0 && (
              <Box sx={{ mt: 1 }}>
                <Typography variant="body2"><b>Ergebnisse:</b></Typography>
                <ul style={{ margin: 0, paddingLeft: 18 }}>
                  {Object.entries(result.ergebnisse).map(([key, value]) => (
                    <li key={key}>
                      {key}: {value}
                    </li>
                  ))}
                </ul>
              </Box>
            )}
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}