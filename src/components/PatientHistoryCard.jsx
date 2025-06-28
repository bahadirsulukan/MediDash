import React from "react";
import patientHistoryStore from "../data/PatientHistoryStore";
import "../pages/PatientDetail.css";
import dayjs from "dayjs";
import { FaHistory, FaUserMd, FaStickyNote } from "react-icons/fa";

export default function PatientHistoryCard({ patientId }) {
  const entries = patientHistoryStore.getHistoryByPatientId(patientId);

  if (!entries || entries.length === 0) return null;

  return (
    <div className="patient-detail-card">
      <div className="patient-detail-header">
        <span style={{ fontSize: 48, marginRight: 32, color: "#1ccfcf" }}>
          <FaHistory />
        </span>
        <h2>Behandlungshistorie</h2>
      </div>
      <div className="patient-detail-fields">
        {entries.map(entry => (
          <div
            className="patient-detail-field"
            key={entry.id}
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
              {entry.behandlungsTyp}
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
                {dayjs(entry.behandlungsDatum).format("DD.MM.YYYY")}
              </div>
              {entry.arzt && (
                <div
                  style={{
                    background: "#ede7f6",
                    color: "#512da8",
                    borderRadius: 8,
                    padding: "2px 12px",
                    fontWeight: 500,
                    fontSize: 14,
                    display: "flex",
                    alignItems: "center",
                    gap: 6
                  }}
                >
                  <FaUserMd style={{ marginRight: 4 }} />
                  {entry.arzt}
                </div>
              )}
            </div>
            {entry.beschreibung && (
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
                    Beschreibung
                  </span>
                  <span className="field-value">{entry.beschreibung}</span>
                </div>
              </div>
            )}
            {entry.bemerkung && (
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
                  <span className="field-value">{entry.bemerkung}</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}