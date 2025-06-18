import React, { useRef, useState } from "react";
import "./document.css";

export default function DocumentScan() {
  const fileInputRef = useRef(null);
  const [preview, setPreview] = useState(null);
  const [status, setStatus] = useState("");

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
      setStatus("Dokument bereit zum Hochladen.");
    }
  };

  const handleScanClick = () => {
    fileInputRef.current.click();
  };

  const handleUpload = () => {
    setStatus("Dokument wird hochgeladen...");
    setTimeout(() => setStatus("Dokument erfolgreich hochgeladen!"), 1500);
  };

  return (
    <div className="document-scan-page">
      <h1 className="document-title">Dokument scannen</h1>
      <div className="document-scan-container">
        <div className="document-preview">
          {preview ? (
            <img src={preview} alt="Dokument Vorschau" />
          ) : (
            <div className="document-placeholder">
              <span>Keine Vorschau verfügbar</span>
            </div>
          )}
        </div>
        <div className="document-actions">
          <input
            type="file"
            accept="image/*,.pdf"
            ref={fileInputRef}
            style={{ display: "none" }}
            onChange={handleFileChange}
          />
          <button className="scan-btn" onClick={handleScanClick}>
            Dokument auswählen
          </button>
          {preview && (
            <button className="upload-btn" onClick={handleUpload}>
              Hochladen
            </button>
          )}
          {status && <div className="document-status">{status}</div>}
        </div>
      </div>
    </div>
  );
}