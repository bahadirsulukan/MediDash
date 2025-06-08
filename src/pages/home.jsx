import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import './home.css'; // Assuming you have a CSS file for styling

function TodayAppointments() {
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


function QuickActions() {
  const [active, setActive] = useState(0);

  const actions = [
    "Patientenverwaltung",
    "Terminsverwaltung",
    "Dokument Scannen"
  ];

  return (
    <div className="dashboard-card quick-actions-card">
      <h2>Quick Actions</h2>
      <div className="quick-actions-buttons">
        {actions.map((label, idx) => (
          <button
            key={label}
            className={`quick-action-btn${active === idx ? " active" : ""}`}
            onClick={() => setActive(idx)}
            type="button"
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

function OpenTasks() {
  return (
    <div className="dashboard-card">
      <h2>Offene Aufgaben</h2>
      {/* ...content... */}
    </div>
  );
}

function LabResults() {
  return (
    <div className="dashboard-card">
      <h2>Ausstehende Laborergebnisse</h2>
      {/* ...content... */}
    </div>
  );
}

function CurrentTasks() {
  return (
    <div className="dashboard-card">
      <h2>Aktuelle Aufgaben</h2>
      {/* ...content... */}
    </div>
  );
}

export default function Home() {
  return (
    <div className="dashboard-container">
      <TodayAppointments />
      <QuickActions />
      <OpenTasks />
      <LabResults />
      <CurrentTasks />
    </div>
  );
}