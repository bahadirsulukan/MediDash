import React from "react";
import "./RightSidebar.css";

export default function QuickActions() {
  return (
    <div className="rs-section rs-section-quick">
      <div className="rs-title">Quick Actions</div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <button className="rs-quick-btn">Patientenverwaltung</button>
        <button className="rs-quick-btn">Terminsverwaltung</button>
        <button className="rs-quick-btn">Dokument Scannnen</button>
      </div>
    </div>
  );
}