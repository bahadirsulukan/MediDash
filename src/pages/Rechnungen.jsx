import React, { useState } from "react";
import "./rechnung.css";
import { QuickActions, CurrentTasks } from "./home";

export default function RechnungPage() {
  const [rechnungen, setRechnungen] = useState([]);
  const [form, setForm] = useState({ vorname: "", nachname: "", datum: "", datei: null });
  const [search, setSearch] = useState("");
  const [showSaveCancel, setShowSaveCancel] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.type === "application/pdf") {
      setForm((prev) => ({ ...prev, datei: file }));
      setShowSaveCancel(true);
    } else {
      alert("Nur PDF-Dateien erlaubt.");
    }
  };

  const handleSpeichern = () => {
    if (!form.vorname || !form.nachname || !form.datum || !form.datei) {
      alert("Alle Felder inkl. PDF-Datei ausfüllen!");
      return;
    }
    setRechnungen([...rechnungen, { ...form }]);
    setForm({ vorname: "", nachname: "", datum: "", datei: null });
    setShowSaveCancel(false);
  };

  const handleAbbrechen = () => {
    setForm((prev) => ({ ...prev, datei: null }));
    setShowSaveCancel(false);
  };

  const handleLöschenEinzeln = (index) => {
    const bestätigen = window.confirm("Willst du diese Rechnung wirklich löschen?");
    if (!bestätigen) return;
    const newList = [...rechnungen];
    newList.splice(index, 1);
    setRechnungen(newList);
  };

  const gefiltert = rechnungen.filter(
    (r) =>
      r.vorname.toLowerCase().includes(search.toLowerCase()) ||
      r.nachname.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="rechnung-layout">
      <div className="rechnung-main">
        <h2 className="text-center">Rechnungen</h2>

        <div className="form-row">
          <input className="name padding" name="vorname" placeholder="Vorname" value={form.vorname} onChange={handleInputChange} />
          <input className="name display-block padding" name="nachname" placeholder="Nachname" value={form.nachname} onChange={handleInputChange} />
          <input className="name display-block padding" name="datum" type="date" value={form.datum} onChange={handleInputChange} />
          <input type="file" accept=".pdf" onChange={handleFileChange} />
        </div>

        {showSaveCancel && (
          <div className="form-row text-center">
            <button className="ml bg-g" onClick={handleSpeichern}>Speichern</button>
            <button className="bg-g" onClick={handleAbbrechen}>Abbrechen</button>
          </div>
        )}

        <div className="text-center">
          <input
            className="search name"
            placeholder="Rechnungen durchsuchen..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="rechnungs-anzeige">
          {gefiltert.map((r, i) => (
            <div className="rechnung-pdf-box" key={i}>
              <div className="rechnung-meta">
                <div>
                  <p><strong>{r.vorname} {r.nachname}</strong></p>
                  <p className="display-block mt-10">{r.datum}</p>
                </div>
                <button className="bg-g" onClick={() => handleLöschenEinzeln(i)}>Löschen</button>
              </div>
              <div className="pdf-thumbnail" onClick={() => window.open(URL.createObjectURL(r.datei), "_blank")}>
                <img src="/PDF_file_icon.svg" alt="PDF Vorschau" />
                <p className="pdf-open-hint">PDF anzeigen</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rechnung-sidebar">
        <QuickActions />
        <CurrentTasks />
      </div>
    </div>
  );
}
