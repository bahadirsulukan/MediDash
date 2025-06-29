import React, { useState } from "react";
import { observer } from "mobx-react-lite";
import patientStore from "../data/PatientStore";
import { appointmentStore } from "../data/AppointmentStore";
import patientHistoryStore from "../data/PatientHistoryStore";
import { Box, Button, TextField, Autocomplete, MenuItem, ToggleButton, ToggleButtonGroup } from "@mui/material";
import dayjs from "dayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";

const ARZTE = ["Dr. Müller", "Dr. Schmidt", "Dr. Fischer", "Dr. Braun"];

const AddHistoryEntry = observer(() => {
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [modus, setModus] = useState(""); // "in", "ausserhalb"
  const [selectedCheckedIn, setSelectedCheckedIn] = useState(null);
  const [selectedNotCheckedIn, setSelectedNotCheckedIn] = useState(null);
  const [beschreibung, setBeschreibung] = useState("");
  const [arzt, setArzt] = useState(ARZTE[0]);
  const [bemerkung, setBemerkung] = useState("");
  const [customDate, setCustomDate] = useState(dayjs());
  const [success, setSuccess] = useState(false);

  // Patient options
  const patientOptions = patientStore.patients.map(
    p => `${p.versicherungsNummer} (${p.vorname} ${p.nachname})`
  );

  // Get patient object
  const patientObj = selectedPatient
    ? patientStore.patients.find(
        p => selectedPatient.startsWith(p.versicherungsNummer)
      )
    : null;

  // Vergangene, eingecheckte Termine
  const checkedInAppointments = patientObj
    ? patientObj.termine.filter(
        appt =>
          appt.date.isBefore(dayjs(), "minute") &&
          appt.checkedIn === true
      )
    : [];

  // Vergangene, NICHT eingecheckte Termine
  const notCheckedInAppointments = patientObj
    ? patientObj.termine.filter(
        appt =>
          appt.date.isBefore(dayjs(), "minute") &&
          appt.checkedIn === false
      )
    : [];

  const handleSubmit = e => {
    e.preventDefault();
    if (!patientObj || !beschreibung || !arzt) return;

    let behandlungsDatum = null;
    let behandlungsTyp = "Arzttermin";

    // Termin in Praxis: entweder eingecheckt oder nicht eingecheckt
    if (modus === "in") {
      let appt = selectedCheckedIn || selectedNotCheckedIn;
      if (!appt) return;
      behandlungsDatum = appt.date;
      behandlungsTyp = "Arzttermin";

      // Wenn nicht eingecheckt, dann jetzt einchecken!
      if (!appt.checkedIn) {
        appt.checkedIn = true;
        appt.checkedInAt = dayjs();
      }
    } else if (modus === "ausserhalb") {
      if (!customDate) return;
      behandlungsDatum = customDate;
      behandlungsTyp = "Externer Termin";
    } else {
      return;
    }

    patientHistoryStore.addHistoryEntry({
      id: Math.floor(Math.random() * 100000),
      patientId: patientObj.id,
      behandlungsDatum,
      behandlungsTyp,
      beschreibung,
      arzt,
      bemerkung
    });
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      setSelectedPatient(null);
      setModus("");
      setSelectedCheckedIn(null);
      setSelectedNotCheckedIn(null);
      setBeschreibung("");
      setArzt(ARZTE[0]);
      setBemerkung("");
      setCustomDate(dayjs());
    }, 1500);
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box
        sx={{
          maxWidth: 500,
          mx: "auto",
          mt: 6,
          p: 4,
          borderRadius: "18px",
          background: "#fff",
          boxShadow: "0 4px 24px 0 rgba(0,0,0,0.08)",
          border: "1.5px solid #f0f1f3",
          display: "flex",
          flexDirection: "column",
          alignItems: "center"
        }}
      >
        <h2 style={{ marginBottom: 24 }}>Behandlungshistorie hinzufügen</h2>
        {success && (
          <div
            style={{
              background: "#e8f5e9",
              color: "#388e3c",
              borderRadius: 10,
              padding: "12px 24px",
              marginBottom: 24,
              fontWeight: 600,
              fontSize: "1.1rem",
              textAlign: "center"
            }}
          >
            Eintrag erfolgreich gespeichert!
          </div>
        )}
        <form onSubmit={handleSubmit} style={{ width: "100%" }}>
          <Autocomplete
            options={patientOptions}
            value={selectedPatient || null}
            onChange={(e, newValue) => {
              setSelectedPatient(newValue);
              setSelectedCheckedIn(null);
              setSelectedNotCheckedIn(null);
              setModus("");
            }}
            renderInput={params => (
              <TextField
                {...params}
                label="Patient auswählen"
                variant="outlined"
                fullWidth
                sx={{ mb: 3 }}
              />
            )}
          />

          {patientObj && (
            <Box sx={{ mb: 3 }}>
              <ToggleButtonGroup
                value={modus}
                exclusive
                onChange={(e, value) => {
                  setModus(value);
                  setSelectedCheckedIn(null);
                  setSelectedNotCheckedIn(null);
                }}
                fullWidth
              >
                <ToggleButton value="in">Termin in Praxis</ToggleButton>
                <ToggleButton value="ausserhalb">Termin außerhalb</ToggleButton>
              </ToggleButtonGroup>
            </Box>
          )}

          {/* In der Praxis: Auswahl vergangener Termine */}
          {patientObj && modus === "in" && (
            <>
              <Autocomplete
                options={checkedInAppointments}
                getOptionLabel={appt =>
                  appt
                    ? `${dayjs(appt.date).format("DD.MM.YYYY HH:mm")} (Eingecheckt)`
                    : ""
                }
                value={selectedCheckedIn || null}
                onChange={(e, newValue) => {
                  setSelectedCheckedIn(newValue);
                  setSelectedNotCheckedIn(null);
                  // Felder automatisch füllen, wenn ein Termin gewählt wird
                  if (newValue) {
                    setBeschreibung(newValue.description || "");
                    setBemerkung(newValue.bemerkung || "");
                    setArzt(newValue.arzt || ARZTE[0]);
                  } else {
                    setBeschreibung("");
                    setBemerkung("");
                    setArzt(ARZTE[0]);
                  }
                }}
                disabled={!patientObj}
                renderInput={params => (
                  <TextField
                    {...params}
                    label="Eingecheckte Termine"
                    variant="outlined"
                    fullWidth
                    sx={{ mb: 3 }}
                  />
                )}
              />
              <Autocomplete
                options={notCheckedInAppointments}
                getOptionLabel={appt =>
                  appt
                    ? `${dayjs(appt.date).format("DD.MM.YYYY HH:mm")} (Nicht eingecheckt)`
                    : ""
                }
                value={selectedNotCheckedIn || null}
                onChange={(e, newValue) => {
                  setSelectedNotCheckedIn(newValue);
                  setSelectedCheckedIn(null);
                  // Felder zurücksetzen oder ggf. füllen
                  if (newValue) {
                    setBeschreibung(newValue.description || "");
                    setBemerkung(newValue.bemerkung || "");
                    setArzt(newValue.arzt || ARZTE[0]);
                  } else {
                    setBeschreibung("");
                    setBemerkung("");
                    setArzt(ARZTE[0]);
                  }
                }}
                disabled={!!selectedCheckedIn || !patientObj}
                renderInput={params => (
                  <TextField
                    {...params}
                    label="Nicht eingecheckte Termine"
                    variant="outlined"
                    fullWidth
                    sx={{ mb: 3 }}
                  />
                )}
              />
            </>
          )}

          {/* Außerhalb der Praxis: Datum/Uhrzeit wählen */}
          {patientObj && modus === "ausserhalb" && (
            <DateTimePicker
              label="Datum & Uhrzeit (außerhalb)"
              value={customDate}
              onChange={setCustomDate}
              maxDateTime={dayjs()}
              renderInput={params => (
                <TextField
                  {...params}
                  variant="outlined"
                  fullWidth
                  sx={{ mb: 3 }}
                />
              )}
            />
          )}

          {/* Gemeinsame Felder */}
          {patientObj && modus && (
            <>
              <TextField
                label="Beschreibung"
                value={beschreibung}
                onChange={e => setBeschreibung(e.target.value)}
                required
                fullWidth
                variant="outlined"
                sx={{ mb: 3 }}
              />
              {modus === "ausserhalb" ? (
                <TextField
                  label="Arzt"
                  value={arzt}
                  onChange={e => setArzt(e.target.value)}
                  required
                  fullWidth
                  variant="outlined"
                  sx={{ mb: 3 }}
                />
              ) : (
                <TextField
                  select
                  label="Arzt"
                  value={arzt}
                  onChange={e => setArzt(e.target.value)}
                  required
                  fullWidth
                  variant="outlined"
                  sx={{ mb: 3 }}
                >
                  {ARZTE.map(a => (
                    <MenuItem key={a} value={a}>
                      {a}
                    </MenuItem>
                  ))}
                </TextField>
              )}
              <TextField
                label="Bemerkung"
                value={bemerkung}
                onChange={e => setBemerkung(e.target.value)}
                fullWidth
                variant="outlined"
                sx={{ mb: 3 }}
              />
              <Button
                type="submit"
                variant="contained"
                color="success"
                fullWidth
                disabled={
                  (modus === "in" && !selectedCheckedIn && !selectedNotCheckedIn) ||
                  (modus === "ausserhalb" && !customDate) ||
                  !beschreibung ||
                  !arzt
                }
              >
                Speichern
              </Button>
            </>
          )}
        </form>
      </Box>
    </LocalizationProvider>
  );
});

export default AddHistoryEntry;