import React from "react";
import labResultStore from "../data/LabResultStore";
import "../pages/PatientDetail.css";
import dayjs from "dayjs";
import { FaStickyNote, FaVial } from "react-icons/fa";

export default function PatientLabResultsCard({ patientId }) {
  const results = labResultStore.labResults.filter(
    res => String(res.patientId) === String(patientId)
  );

  if (results.length === 0) return null;

  return (
    <div className="patient-detail-card">
      <div className="patient-detail-header">
        <span style={{ fontSize: 48, marginRight: 32, color: "#7ed957" }}>🧪</span>
        <h2>Laborergebnisse</h2>
      </div>
      <div className="patient-detail-fields">
        {results.map(result => (
          <div
            className="patient-detail-field"
            key={result.id}
            style={{
              alignItems: "flex-start",
              background: "#f8fbff",
              borderRadius: 16,
              marginBottom: 18,
              boxShadow: "0 2px 8px 0 #e9eef3",
              padding: 20,
              width: "100%",
              flexDirection: "column"
            }}
          >
            <div className="field-label" style={{ color: "#1ccfcf", fontWeight: 600, fontSize: 18 }}>
              {result.typ}
            </div>
            <div style={{ display: "flex", gap: 16, margin: "8px 0" }}>
              <div
                style={{
                  background: "#e0f7fa",
                  color: "#0097a7",
                  borderRadius: 8,
                  padding: "2px 12px",
                  fontWeight: 500,
                  fontSize: 14,
                }}
              >
                {dayjs(result.datum).format("DD.MM.YYYY")}
              </div>
              <div
                style={{
                  background: result.status === "fertig" ? "#e8f5e9" : "#fffde7",
                  color: result.status === "fertig" ? "#388e3c" : "#fbc02d",
                  borderRadius: 8,
                  padding: "2px 12px",
                  fontWeight: 500,
                  fontSize: 14,
                }}
              >
                {result.status}
              </div>
              {result.labor && (
                <div
                  style={{
                    background: "#ede7f6",
                    color: "#512da8",
                    borderRadius: 8,
                    padding: "2px 12px",
                    fontWeight: 500,
                    fontSize: 14,
                  }}
                >
                  {result.labor}
                </div>
              )}
            </div>
            {result.bemerkung && (
              <div
                className="patient-detail-field"
                style={{
                  margin: "16px 0 0 0",
                  background: "#fff",
                  borderRadius: 14,
                  boxShadow: "0 1px 4px #e9eef3",
                  padding: "14px 18px",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <FaStickyNote color="#1ccfcf" size={20} style={{ minWidth: 20 }} />
                <div>
                  <span className="field-label" style={{ color: "#1ccfcf", fontWeight: 600, marginRight: 8 }}>
                    Bemerkung
                  </span>
                  <span className="field-value">{result.bemerkung}</span>
                </div>
              </div>
            )}
            {result.ergebnisse && Object.keys(result.ergebnisse).length > 0 && (
              <div
                className="patient-detail-field"
                style={{
                  margin: "16px 0 0 0",
                  background: "#fff",
                  borderRadius: 14,
                  boxShadow: "0 1px 4px #e9eef3",
                  padding: "14px 18px",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 12,
                }}
              >
                <FaVial color="#1ccfcf" size={20} style={{ minWidth: 20, marginTop: 3 }} />
                <div>
                  <span className="field-label" style={{ color: "#1ccfcf", fontWeight: 600, marginRight: 8 }}>
                    Ergebnisse
                  </span>
                  <span className="field-value">
                    <ul style={{ margin: 0, paddingLeft: 18 }}>
                      {Object.entries(result.ergebnisse).map(([key, value]) => (
                        <li key={key}>{key}: {value}</li>
                      ))}
                    </ul>
                  </span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}