import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { observer } from "mobx-react-lite";
import dayjs from "dayjs";
import { appointmentStore } from "../data/AppointmentStore"; // <-- use appointmentStore
import labResultStore from "../data/LabResultStore";
import patientStore from "../data/PatientStore";
import './home.css';

export const TodayAppointments = observer(() => {
  const today = dayjs();
  const navigate = useNavigate();

  // Aktuelle Zeit als State, wird jede Sekunde aktualisiert
  const [now, setNow] = useState(dayjs());
  const [search, setSearch] = useState(""); // <-- search state

  useEffect(() => {
    const interval = setInterval(() => setNow(dayjs()), 1000);
    return () => clearInterval(interval);
  }, []);

  // Only show appointments for today
  const todaysAppointments = appointmentStore.appointments
    .filter(appt => appt.date.isSame(today, "day"))
    .sort((a, b) => a.date.valueOf() - b.date.valueOf());

  // Filter appointments by search
  const filteredAppointments = todaysAppointments.filter(appt => {
    const patient = appt.patient;
    if (!patient) return false;
    const name = patient.vorname && patient.nachname
      ? `${patient.vorname} ${patient.nachname}`.toLowerCase()
      : (patient.name || "").toLowerCase();
    return name.includes(search.toLowerCase());
  });

  // Helper for time difference
  function getTimeDiffText(termin) {
    const diffMs = dayjs(termin).diff(now);
    if (diffMs < 0) {
      return "Appointment passed";
    }
    const totalSeconds = Math.floor(diffMs / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    if (hours > 0) {
      return `${hours} h ${minutes < 10 ? "0" : ""}${minutes} m ${seconds < 10 ? "0" : ""}${seconds} s`;
    }
    return `${minutes} m ${seconds < 10 ? "0" : ""}${seconds} s`;
  }

  return (
    <div className="dashboard-card today-appointments-card">
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 8 }}>
        <h2 style={{ margin: 0, marginRight: 12, whiteSpace: "nowrap" }}>Today's appointments</h2>
        <input
          type="text"
          placeholder="Search patient..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            background: "#f4f4f4",
            border: "2px solid #bbb",
            borderRadius: "18px",
            padding: "8px 18px",
            fontSize: "1rem",
            outline: "none",
            color: "#555",
            flex: "0 0 280px",
            margin: 0
          }}
        />
        <span style={{ color: "#888", fontWeight: 500, fontSize: "1.1rem", marginLeft: "auto" }}>
          {now.format("HH:mm:ss")}
        </span>
      </div>
      <div className="appointments-header" style={{
        display: "flex",
        alignItems: "center",
        fontWeight: 600,
        fontSize: "1.05rem",
        color: "#888",
        padding: "0 0 8px 0"
      }}>
        <span style={{ flex: 1, textAlign: "left" }}>Name</span>
        <span style={{ flex: 2, textAlign: "center" }}>Appointment time</span>
        <span style={{ flex: 1, textAlign: "right" }}>Appointment type</span>
        <span style={{ width: 32 }}></span>
      </div>
      <div className="appointments-list">
        {filteredAppointments.map((appointment) => (
          <div className="appointment-row" key={appointment.id}>
            <button
              className="name-link"
              onClick={() => {
                if (appointment.patient && appointment.patient.id) {
                  navigate(`/patient/${appointment.patient.id}`);
                }
              }}
              style={{
                background: "none",
                border: "none",
                color: "#222",
                cursor: appointment.patient && appointment.patient.id ? "pointer" : "not-allowed",
                fontSize: "inherit",
                fontWeight: 500,
                padding: 0,
                paddingLeft: 10,
                flex: 1,
                textAlign: "left"
              }}
              disabled={!appointment.patient || !appointment.patient.id}
            >
              {appointment.patient.vorname
                ? `${appointment.patient.vorname} ${appointment.patient.nachname}`
                : appointment.patient.name}
            </button>
            <span style={{
              flex: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 16
            }}>
              <span
                className="termin-zeit"
                style={{
                  color:
                    appointment.date.diff(now, "minute") < 0
                      ? "red"
                      : "green",
                  fontSize: "1.1rem"
                }}
              >
                {appointment.date.format("HH:mm")}
              </span>
              <span
                style={{
                  color:
                    appointment.date.diff(now, "minute") < 0
                      ? "red"
                      : "green",
                  fontWeight: 500
                }}
              >
                {getTimeDiffText(appointment.date)}
              </span>
            </span>
            {/* Art des Termins im Dashboard-Farbstil */}
            <span
              style={{
                flex: 1,
                textAlign: "right",
                fontWeight: 700,
                fontSize: "1.15rem",
                color: "#1ccfcf", // Türkis für die Beschreibung
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-end"
              }}
            >
              {appointment.description ? (
                <span style={{ fontWeight: 500, fontSize: "1.05rem", color: "#0F4E4F" }}>
                  {appointment.description}
                </span>
              ) : (
                <span style={{ color: "#bbb", fontWeight: 400, fontSize: "0.95rem" }}>
                  No description
                </span>
              )}
            </span>
            <span
              className="arrow"
              style={{ marginLeft: 16, cursor: appointment.patient && appointment.patient.id ? "pointer" : "not-allowed" }}
              onClick={() => {
                if (appointment.patient && appointment.patient.id) {
                  navigate(`/patient/${appointment.patient.id}`);
                }
              }}
              tabIndex={appointment.patient && appointment.patient.id ? 0 : -1}
              role="button"
              aria-label="Open patient profile"
            >
              {'>'}
            </span>
          </div>
        ))}
        {filteredAppointments.length === 0 && (
          <div style={{ color: "#888", padding: 24, textAlign: "center" }}>
            No matching patients.
          </div>
        )}
      </div>
    </div>
  );
});

export function QuickActions() {
  const [active, setActive] = useState(0);
  const navigate = useNavigate();

  const actions = [
    "Patient management",
    "Appointment management",
    "Scan document"
  ];

  const handleActionClick = (idx) => {
    setActive(idx);
    if (actions[idx] === "Scan document") {
      navigate("/document-upload");
    }
    // Add further navigation handling here if needed
  };

  return (
    <div className="dashboard-card quick-actions-card">
      <h2 className="mt-0 text-center">Quick Actions</h2>
      <div className="quick-actions-buttons mt-0">
        {actions.map((label, idx) => (
          <button
            key={label}
            className={`quick-action-btn${active === idx ? " active" : ""}`}
            onClick={() => handleActionClick(idx)}
            type="button"
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function OpenTasks() {
  const [tasks, setTasks] = useState([
    "Prepare prescription",
    "Verify insurance details"
  ]);
  const [input, setInput] = useState("");

  const handleAddTask = (e) => {
    e.preventDefault();
    if (input.trim()) {
      setTasks([...tasks, input.trim()]);
      setInput("");
    }
  };

  const handleDeleteTask = (idxToDelete) => {
    setTasks(tasks.filter((_, idx) => idx !== idxToDelete));
  };

  return (
    <div className="dashboard-card offene-aufgaben-card">
      <h2>To-do list</h2>
      <ul className="tasks-list">
        {tasks.map((task, idx) => (
          <li key={idx} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span>{task}</span>
            <button
              type="button"
              className="task-delete-btn"
              onClick={() => handleDeleteTask(idx)}
              aria-label="Delete task"
              title="Delete task"
            >
              <span aria-hidden="true">&times;</span>
            </button>
          </li>
        ))}
      </ul>
      <form className="task-form" onSubmit={handleAddTask}>
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Add a new task..."
          className="task-input"
        />
        <button type="submit" className="task-add-btn">+</button>
      </form>
    </div>
  );
}

export const LabResults = observer(() => {
  // IDs der Patienten mit Termin heute
  const today = dayjs();
  const navigate = useNavigate(); // <-- Add this line
  const todaysPatientIds = new Set(
    appointmentStore.appointments
      .filter(appt => appt.date.isSame(today, "day") && appt.patient && appt.patient.id)
      .map(appt => appt.patient.id)
  );

  // Nur Laborergebnisse dieser Patienten, jeweils das aktuellste pro Patient
  const latestResults = [];
  const seen = new Set();
  const sorted = [...labResultStore.labResults].sort((a, b) => b.datum.valueOf() - a.datum.valueOf());
  for (const lr of sorted) {
    if (
      todaysPatientIds.has(lr.patientId) &&
      !seen.has(lr.patientId)
    ) {
      latestResults.push(lr);
      seen.add(lr.patientId);
    }
  }

  if (latestResults.length === 0) {
    return (
      <div className="dashboard-card lab-results-card">
        <h2>Pending lab results</h2>
        <div className="lab-results-list" style={{ color: "#888", fontStyle: "italic" }}>
          No lab results for today's patients.
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-card lab-results-card">
      <h2>Pending lab results</h2>
      <div className="lab-results-list">
        {latestResults.map((lr) => {
          const patient = patientStore.getPatientById(lr.patientId);
          return (
            <div className="lab-result-row" key={lr.id}>
              <button
                className="name-link"
                onClick={() => {
                  if (patient && patient.id) {
                    navigate(`/patient/${patient.id}`);
                  }
                }}
                style={{
                  background: "none",
                  border: "none",
                  color: "#1976d2",
                  cursor: patient && patient.id ? "pointer" : "not-allowed",
                  fontSize: "inherit",
                  fontWeight: 500,
                  padding: 0,
                  textAlign: "left"
                }}
                disabled={!patient || !patient.id}
              >
                {patient ? `${patient.vorname} ${patient.nachname}` : `Patient #${lr.patientId}`}
              </button>
              <span className={`lab-result-status${lr.laborStatus === "done" ? " done" : ""}`}>
                {lr.laborStatus === "done" ? "Done" : "In progress"}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
});

export function CurrentTasks() {
  const tasks = [
    { time: "09:00", name: "John Doe", action: "Check-up" },
    { time: "09:15", name: "Maria Garcia", action: "Blutentnahme" },
    { time: "10:00", name: "John Doe", action: "Check-up" }
  ];

  return (
    <div className="dashboard-card current-tasks-card">
      <h2 className="mt-0 text-center">Current tasks</h2>
      <div className="current-tasks-list">
        {tasks.map((t, idx) => (
          <div className="current-task-row mt-0" key={idx}>
            <span className="current-task-time">{t.time}</span>
            <span className="current-task-name">{t.name}</span>
            <span className="current-task-arrow">→</span>
            <span className="current-task-action">{t.action}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="dashboard-grid">
      <TodayAppointments />
      <div className="dashboard-row">
        <OpenTasks />
        <LabResults />
      </div>
    </div>
  );
}

