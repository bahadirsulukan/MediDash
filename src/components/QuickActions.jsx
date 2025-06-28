import React from "react";
import { useNavigate } from "react-router-dom";
import "./RightSidebar.css";

export default function QuickActions() {
  const navigate = useNavigate();

  return (

    <div className="rs-section rs-section-quick">
      <div className="rs-title">Quick Actions</div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <button onClick={() => navigate("/add-patient")} className="rs-quick-btn">Patient hinzufügen</button>
        <button onClick={() => navigate("/add-appointment")} className="rs-quick-btn">Termin hinzufügen</button>
        <button  onClick={() => navigate("/rechnung-upload")} className="rs-quick-btn">Rechnung hinzufügen</button>
        <button
          className="rs-quick-btn"
          onClick={() => navigate("/document-upload")}
        >
          Dokument Scannnen
        </button>
        
        

        <button
          className="rs-quick-btn"
          onClick={() => navigate("/lab-request")}
        >
          Laborergebnisse anfordern
        </button>
      </div>
    </div>
  );
}