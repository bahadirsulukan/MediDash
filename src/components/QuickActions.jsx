import React from "react";
import { useNavigate } from "react-router-dom";
import "./RightSidebar.css";

export default function QuickActions() {
  const navigate = useNavigate();

  return (
    <div className="rs-section rs-section-quick">
      <div className="rs-title">Quick Actions</div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <button className="rs-quick-btn">Patientenverwaltung</button>
        <button className="rs-quick-btn">Terminsverwaltung</button>
        <button
          className="rs-quick-btn"
          onClick={() => navigate("/document_upload.jsx")}
        >
          Dokument Scannnen
        </button>
      </div>
    </div>
  );
}