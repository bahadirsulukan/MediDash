import React, { useState } from "react";
import "./settings.css";
import { Switch } from "@mui/material";

const APP_VERSION = "1.0.0";
const VERSIONS = ["1.1.0"]; // Liste der neuen Versionen

export default function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [feedbackText, setFeedbackText] = useState("");
  const [updateOpen, setUpdateOpen] = useState(false);
  const [loadingUpdate, setLoadingUpdate] = useState(false);
  const [currentVersion, setCurrentVersion] = useState(APP_VERSION);
  const [nextVersionIndex, setNextVersionIndex] = useState(0);
  const [noUpdateInfoOpen, setNoUpdateInfoOpen] = useState(false); // NEU

  const handleUpdateClick = () => {
    if (nextVersionIndex >= VERSIONS.length) {
      setNoUpdateInfoOpen(true); // Info-Modal öffnen
      return;
    }
    setUpdateOpen(true);
    setLoadingUpdate(true);
    setTimeout(() => {
      setLoadingUpdate(false);
      if (nextVersionIndex < VERSIONS.length) {
        setCurrentVersion(VERSIONS[nextVersionIndex]);
        setNextVersionIndex(nextVersionIndex + 1);
      }
    }, 1800); // Simuliert Ladevorgang
  };

  return (
    <div className="settings-page">
      <h2 className="settings-title">Settings</h2>
      
      <div className="settings-box">
        <span>Profile</span>
        <span style={{ fontWeight: 500, color: "#1ccfcf" }}>Dr. med. Tim Mann</span>
      </div>
      <div className="settings-box">
        <span>Notifications</span>
        <Switch
          checked={notifications}
          onChange={() => setNotifications((v) => !v)}
          color="primary"
        />
      </div>
      <div className="settings-box">
        <span>Password</span>
        <button className="settings-btn" onClick={() => alert("Change password!")}>
          Change password
        </button>
      </div>
      <div className="settings-box">
        <span>App version</span>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontWeight: 500 }}>{currentVersion}</span>
          <button
            className="settings-btn"
            onClick={handleUpdateClick}
          >
            Check for updates
          </button>
        </div>
      </div>
      <div className="settings-box">
        <span>Feedback</span>
        <button
          className="settings-btn"
          onClick={() => setFeedbackOpen(true)}
        >
          Leave feedback
        </button>
      </div>
      <div className="settings-box logout">
        <button className="settings-logout-btn" onClick={() => alert("Logged out!")}>
          Log out
        </button>
      </div>

      {/* Update Modal */}
      {updateOpen && (
        <div className="settings-feedback-modal">
          <div className="settings-feedback-box">
            <div className="settings-feedback-title" style={{ marginBottom: 18 }}>Update</div>
            {loadingUpdate ? (
              <div style={{ margin: "24px 0" }}>
                <div className="loader" />
                <div>Checking for updates...</div>
              </div>
            ) : (
              <div style={{ margin: "18px 0" }}>
                <div style={{ fontSize: "1.1rem", marginBottom: 10 }}>
                  New version found: <b>{VERSIONS[nextVersionIndex - 1]}</b>
                </div>
                <div style={{ color: "#1ccfcf", marginBottom: 18 }}>
                  The application has been updated successfully!
                </div>
                <button
                  className="settings-btn"
                  onClick={() => setUpdateOpen(false)}
                  style={{ marginTop: 6 }}
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Info modal when no updates remain */}
      {noUpdateInfoOpen && (
        <div className="settings-feedback-modal">
          <div className="settings-feedback-box">
            <div className="settings-feedback-title" style={{ marginBottom: 18 }}>Update</div>
            <div style={{ fontSize: "1.1rem", marginBottom: 10 }}>
              You are already on the latest version.
            </div>
            <div style={{ color: "#1ccfcf", marginBottom: 18 }}>
              No new updates are available.
            </div>
            <button
              className="settings-btn"
              onClick={() => setNoUpdateInfoOpen(false)}
              style={{ marginTop: 6 }}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Feedback Modal */}
      {feedbackOpen && (
        <div className="settings-feedback-modal">
          <div className="settings-feedback-box">
            <div className="settings-feedback-title">Leave feedback</div>
            <textarea
              className="settings-feedback-textarea"
              value={feedbackText}
              onChange={e => setFeedbackText(e.target.value)}
              placeholder="Your feedback..."
            />
            <div className="settings-feedback-actions">
              <button
                className="settings-btn"
                style={{ background: "#f5f5f5", color: "#222" }}
                onClick={() => setFeedbackOpen(false)}
              >
                Cancel
              </button>
              <button
                className="settings-btn"
                style={{ background: "#1ccfcf", color: "#fff" }}
                onClick={() => {
                  alert("Thanks for your feedback!");
                  setFeedbackOpen(false);
                  setFeedbackText("");
                }}
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}