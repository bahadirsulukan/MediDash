import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // <--- HINZUGEFÜGT
import './home.css';

export function TodayAppointments() {
  return (
    <div className="dashboard-card today-appointments-card">
      <h2>Termine heute</h2>
      <div className="appointments-list">
        <div className="appointment-row">
          <span className="name">John Doe</span>
          <span className="status">wartet</span>
          <span className="arrow">{'>'}</span>
        </div>
        <div className="appointment-row">
          <span className="name">Maria Garcia</span>
          <span className="status">wartet</span>
          <span className="arrow">{'>'}</span>
        </div>
        <div className="appointment-row">
          <span className="name">Robert Smith</span>
          <span className="status in-treatment">in Behandlung</span>
          <span className="arrow">{'>'}</span>
        </div>
        <div className="appointment-row">
          <span className="name">Emily Johnson</span>
          <span className="status">wartet</span>
          <span className="arrow">{'>'}</span>
        </div>
        <div className="appointment-row">
          <span className="name">Michael Brown</span>
          <span className="status in-treatment">in Behandlung</span>
          <span className="arrow">{'>'}</span>
        </div>
        <div className="appointment-row">
          <span className="name">Michael Katrin</span>
          <span className="status in-treatment">in Behandlung</span>
          <span className="arrow">{'>'}</span>
        </div>
        <div className="appointment-row">
          <span className="name">Abdelhafid Mrhailaf</span>
          <span className="status in-treatment">in Behandlung</span>
          <span className="arrow">{'>'}</span>
        </div>
      </div>
    </div>
  );
}

export function QuickActions() {
  const [active, setActive] = useState(0);
  const navigate = useNavigate(); // <--- HINZUGEFÜGT

  const actions = [
    "Patientenverwaltung",
    "Terminsverwaltung",
    "Dokument Scannen"
  ];

  const handleActionClick = (idx) => {
    setActive(idx);
    if (actions[idx] === "Dokument Scannen") {
      navigate("/document"); // <--- Navigiert zur Dokument-Seite
    }
    // Hier kannst du ggf. weitere Navigationen für andere Actions ergänzen
  };

  return (
    <div className="dashboard-card quick-actions-card">
      <h2>Quick Actions</h2>
      <div className="quick-actions-buttons">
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
    "Rezept vorbereiten",
    "Versicherungsdaten überprüfen"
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
      <h2>Offene Aufgaben</h2>
      <ul className="tasks-list">
        {tasks.map((task, idx) => (
          <li key={idx} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span>{task}</span>
            <button
              type="button"
              className="task-delete-btn"
              onClick={() => handleDeleteTask(idx)}
              aria-label="Aufgabe löschen"
              title="Aufgabe löschen"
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
          placeholder="Neue Aufgabe hinzufügen..."
          className="task-input"
        />
        <button type="submit" className="task-add-btn">+</button>
      </form>
    </div>
  );
}

export function LabResults() {
  const results = [
    { name: "H. Schulz", status: "in Bearbeitung" },
    { name: "T. Müller", status: "in Bearbeitung" },
    { name: "A. Schmidt", status: "Fertig" }
  ];

  return (
    <div className="dashboard-card lab-results-card">
      <h2>Ausstehende Laborergebnisse</h2>
      <div className="lab-results-list">
        {results.map((r, idx) => (
          <div className="lab-result-row" key={idx}>
            <span className="lab-result-name">{r.name}</span>
            <span className={`lab-result-status${r.status === "Fertig" ? " done" : ""}`}>
              {r.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CurrentTasks() {
  const tasks = [
    { time: "09:00", name: "John Doe", action: "Check-up" },
    { time: "09:15", name: "Maria Garcia", action: "Blutentnahme" },
    { time: "10:00", name: "John Doe", action: "Check-up" }
  ];

  return (
    <div className="dashboard-card current-tasks-card">
      <h2>Aktuelle Aufgaben</h2>
      <div className="current-tasks-list">
        {tasks.map((t, idx) => (
          <div className="current-task-row" key={idx}>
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