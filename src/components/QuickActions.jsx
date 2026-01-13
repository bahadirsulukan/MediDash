import React from "react";
import { useNavigate } from "react-router-dom";
import "./RightSidebar.css";
import { useLocation } from "react-router-dom";



export default function QuickActions() {
  const navigate = useNavigate();
  const location = useLocation();
  return (

    <div className="rs-section rs-section-quick">
      <div className="rs-title">Quick Actions</div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <button onClick={() => navigate("/add-patient", { state: { backgroundLocation: location } })} className="rs-quick-btn">Add patient</button>
        <button onClick={() => navigate("/add-appointment", { state: { backgroundLocation: location } })} className="rs-quick-btn">Add appointment</button>
        <button  onClick={() => navigate("/rechnung-upload")} className="rs-quick-btn">Add invoice</button>
        <button
          className="rs-quick-btn"
          onClick={() => navigate("/document-upload")}
        >
          Upload document
        </button>
        
        

        <button
          className="rs-quick-btn"
          onClick={() => navigate("/lab-request")}
        >
          Request lab results
        </button>
        <button
          className="rs-quick-btn"
          onClick={() => navigate("/add-history")}
        >
          Add patient history
        </button>
      </div>
    </div>
  );
}