import React, { useState, useEffect } from "react";
import { useDarkMode } from "../context/DarkModeContext";
import "./settings.css";

// QuickActions bleibt unverändert!
function QuickActions() {
  return (
    <div className="side-box">
      <h2 className="quick-actions-title">Quick Actions</h2>
      <div className="quick-actions-btns">
        <button>Patientenverwaltung</button>
        <button>Terminverwaltung</button>
        <button>Dokument Scannen</button>
      </div>
    </div>
  );
}

function AktuelleAufgaben() {
  const tasks = [
    { time: "09:00", name: "John Doe", action: "Check-up" },
    { time: "09:15", name: "Maria Garcia", action: "Blutentnahme" },
    { time: "10:00", name: "John Doe", action: "Check-up" },
    { time: "10:45", name: "John Doe", action: "Check-up" },
  ];

  return (
    <div className="side-box aktuelle-aufgaben-box">
      <h2 className="aufgaben-title">Aktuelle Aufgaben</h2>
      <ul className="aufgaben-list">
        {tasks.map((task, idx) => (
          <li className="aufgaben-item" key={idx}>
            <span className="aufgaben-time">{task.time}</span>
            <span className="aufgaben-name">{task.name}</span>
            <span className="aufgaben-arrow">→</span>
            <span className="aufgaben-action">{task.action}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProfileBox({ role = "MFA" }) {
  return (
    <div className="settings-row">
      <span>Profil</span>
      <span className="profile-role">{role}</span>
    </div>
  );
}

function PasswordBox() {
  const handleChangePassword = () => alert("Passwort ändern!");
  return (
    <div className="settings-row">
      <span>Passwort</span>
      <button className="settings-btn" onClick={handleChangePassword}>
        Passwort ändern
      </button>
    </div>
  );
}

function NotificationsBox() {
  const [enabled, setEnabled] = useState(true);
  return (
    <div className="settings-row">
      <span>Benachrichtigungen</span>
      <label className="settings-switch">
        <input
          type="checkbox"
          checked={enabled}
          onChange={() => setEnabled(!enabled)}
        />
        <span className="settings-slider"></span>
      </label>
    </div>
  );
}

function LogoutBox() {
  const handleLogout = () => alert("Abgemeldet!");
  return (
    <div className="settings-row logout">
      <button className="settings-logout-btn" onClick={handleLogout}>
        Abmelden
      </button>
    </div>
  );
}

function DarkModeBox() {
  const { darkMode, setDarkMode } = useDarkMode();

  return (
    <div className="settings-row">
      <span>Dark Mode</span>
      <label className="settings-switch">
        <input
          type="checkbox"
          checked={darkMode}
          onChange={() => setDarkMode(!darkMode)}
        />
        <span className="settings-slider"></span>
      </label>
    </div>
  );
}

export default function Settings() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("darkmode");
    } else {
      document.body.classList.remove("darkmode");
    }
  }, [darkMode]);

  // Beispiel: Rolle könnte später dynamisch aus dem User-Objekt kommen
  const userRole = "Arzt"; // oder "MFA"

  return (
    <div className="settings-grid-main">
      <h1 className="settings-title">Einstellungen</h1>
      <ProfileBox role={userRole} />
      <PasswordBox />
      <NotificationsBox />
      <DarkModeBox />
      <LogoutBox />
    </div>
  );
}