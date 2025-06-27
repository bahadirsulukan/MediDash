import React, { useState } from "react";
import { observer } from "mobx-react-lite";
import patientStore from "../data/PatientStore";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import dayjs from "dayjs";
import SearchField from "../components/searchField";

const PatientTable = observer(() => {
  const {
    patients
  } = patientStore;

  const [searchQuery, setSearchQuery] = useState("");
      
  // Utility function to calculate age
  const getAge = (birthdate) => {
    return dayjs().diff(dayjs(birthdate), "year");
  };

  // Utility to get the most recent past appointment
  const getLetzterTermin = (termine) => {
    const now = dayjs();
    const past = termine.filter((t) => t.date.isBefore(now));
    const latest = past.sort((a, b) => b.date.diff(a.date))[0];
    return latest ? latest.getFormattedDate("DD.MM.YYYY") : "-";
  };

  return (
    <Box p={3}>
      <h2 style={{ margin: 0 }}>Patientenübersicht</h2>
        <SearchField
        placeholder="Patient suchen"
        value={searchQuery}
        onChange={(e) => {setSearchQuery(e.target.value);
        }}
        />
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
                <TableRow
                    sx={{
                    backgroundColor: "#f5f5f5",
                    }}
                >
                    {[
                    "Name",
                    "Alter",
                    "Letzter Termin",
                    "Nächster Termin",
                    "Versicherungsnummer",
                    "Geschlecht",
                    ].map((label) => (
                    <TableCell
                        key={label}
                        sx={{
                        fontWeight: "bold",
                        textTransform: "uppercase",
                        fontSize: "0.85rem",
                        color: "#333",
                        borderBottom: "2px solid #ccc",
                        }}
                    >
                        {label}
                    </TableCell>
                    ))}
                </TableRow>
          </TableHead>
          <TableBody>
            {patients.map((patient) => (
              <TableRow key={patient.id}>
                <TableCell>{`${patient.vorname} ${patient.nachname}`}</TableCell>
                <TableCell>{getAge(patient.geburtsdatum)}</TableCell>
                <TableCell>{getLetzterTermin(patient.termine)}</TableCell>
                <TableCell>
                  {patient.naechsterTermin
                    ? patient.naechsterTermin.getFormattedDate("DD.MM.YYYY")
                    : "-"}
                </TableCell>
                <TableCell>{patient.versicherungsNummer}</TableCell>
                <TableCell>-</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
});

export default PatientTable;
