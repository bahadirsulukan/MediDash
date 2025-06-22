import React from "react";
import { useNavigate } from "react-router-dom";
import "./RightSidebar.css";

export default function QuickActions() {
  const navigate = useNavigate();

  return (
    <div className="rs-section rs-section-quick">
      <div className="rs-title">Quick Actions</div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <button className="rs-quick-btn">Neue Patient hinzufügen</button>
        <button className="rs-quick-btn">Neue Termin hinzufügen</button>
        <button
          className="rs-quick-btn"
          onClick={() => navigate("/document-upload")}
        >
          Dokument Scannnen
        </button>
      </div>
    </div>
  );
}