import React, { useState, useEffect } from "react";
import "./settings.css";
import { Switch } from "@mui/material";

export default function Settings({ darkMode, setDarkMode }) {
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("darkmode");
    } else {
      document.body.classList.remove("darkmode");
    }
  }, [darkMode]);

  return (
    <div className="settings-page">
      <h2 className="settings-title">Einstellungen</h2>
      <div className="settings-box">
        <span>Profil</span>
        <span>Arzt</span>
      </div>
      <div className="settings-box">
        <span>Passwort</span>
        <button className="settings-btn" onClick={() => alert("Passwort ändern!")}>
          Passwort ändern
        </button>
      </div>
      <div className="settings-box">
        <span>Benachrichtigungen</span>
        <Switch
          checked={notifications}
          onChange={() => setNotifications((v) => !v)}
          color="primary"
        />
      </div>
      <div className="settings-box">
        <span>Dark Mode</span>
        <Switch
          checked={darkMode}
          onChange={() => setDarkMode((v) => !v)}
          color="primary"
        />
      </div>
      <div className="settings-box logout">
        <button className="settings-logout-btn" onClick={() => alert("Abgemeldet!")}>
          Abmelden
        </button>
      </div>
    </div>
  );
}