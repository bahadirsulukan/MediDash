import { useParams } from "react-router-dom";
import patientStore from "../data/PatientStore";

export default function PatientDetail() {
  const { id } = useParams();
  const patient = patientStore.patients.find(p => String(p.id) === String(id));

  if (!patient) return <div>Patient nicht gefunden.</div>;

  return (
    <div className="dashboard-card patient-detail-card">
      <h2>Patientenkarte: {patient.vorname} {patient.nachname}</h2>
      <p><b>Versicherungsnummer:</b> {patient.versicherungsNummer}</p>
      <p><b>Geburtsdatum:</b> {patient.geburtsdatum.format("DD.MM.YYYY")}</p>
      <p><b>Krankheiten:</b> {patient.krankheiten.length > 0 ? patient.krankheiten.join(", ") : "Keine"}</p>
      <p><b>Nächster Termin:</b> {patient.naechsterTermin.format("DD.MM.YYYY")}</p>
      <p><b>Patienten-ID:</b> {patient.id}</p>
      {/* Weitere wichtige Daten nach Bedarf */}
    </div>
  );
}