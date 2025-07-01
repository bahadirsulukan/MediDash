import { useParams } from "react-router-dom";
import { appointmentStore } from "../data/AppointmentStore";
import { FaIdCard, FaBirthdayCake, FaHeartbeat, FaCalendarAlt, FaUser } from "react-icons/fa";
import "./PatientDetail.css";
import PatientLabResultsCard from "../components/PatientLabResultsCard";
import PatientHistoryCard from "../components/PatientHistoryCard"; // Add this import
import patientStore from "../data/PatientStore.js"

export default function PatientDetail() {
  const { id } = useParams();
  // Patient suchen
  let patient = null;
  const appointment = appointmentStore.appointments.find(
    appt => String(appt.patient.id) === String(id)
  );
  if (appointment && appointment.patient) {
    patient = appointment.patient;
  } else {
    patient = patientStore.getPatientById(Number(id));
  }

  if (!patient) return <div>Patient nicht gefunden.</div>;

  // Alle zukünftigen Termine dieses Patienten
  const upcomingAppointments = appointmentStore.appointments
    .filter(
      appt =>
        appt.patient &&
        String(appt.patient.id) === String(patient.id) &&
        appt.date.isAfter() // nur zukünftige Termine
    )
    .sort((a, b) => a.date.valueOf() - b.date.valueOf());

  return (
    <div className="patient-detail-outer" style={{ display: "flex", gap: 32 }}>
      <div className="patient-detail-card">
        <div className="patient-detail-header">
          <FaUser size={72} color="#e0e0e0" style={{ marginRight: 32 }} />
          <h2>{patient.vorname} {patient.nachname}</h2>
        </div>
        <div className="patient-detail-fields">
          <div className="patient-detail-field">
            <FaIdCard color="#1ccfcf" size={22} />
            <div>
              <div className="field-label">Versicherung</div>
              <div className="field-value">{patient.versicherungsNummer}</div>
            </div>
          </div>
          <div className="patient-detail-field">
            <FaBirthdayCake color="#1ccfcf" size={22} />
            <div>
              <div className="field-label">Geburtsdatum</div>
              <div className="field-value">{patient.geburtsdatum.format("DD.MM.YYYY")}</div>
            </div>
          </div>
          <div className="patient-detail-field">
            <FaHeartbeat color="#1ccfcf" size={22} />
            <div>
              <div className="field-label">Krankheiten</div>
              <div className="field-value">{patient.krankheiten.length > 0 ? patient.krankheiten.join(", ") : "Keine"}</div>
            </div>
          </div>
          <div className="patient-detail-field">
            <FaCalendarAlt color="#1ccfcf" size={22} />
            <div>
              <div className="field-label">Nächste Termine</div>
              <div className="field-value">
                {upcomingAppointments.length > 0 ? (
                  <ul style={{margin: 0, paddingLeft: 18}}>
                    {upcomingAppointments.map(appt => (
                      <li key={appt.id}>
                        {appt.date.format("DD.MM.YYYY HH:mm")} – {appt.art || "Allgemein"}
                      </li>
                    ))}
                  </ul>
                ) : (
                  "Keine zukünftigen Termine"
                )}
              </div>
            </div>
          </div>
          <div className="patient-detail-field">
            <FaUser color="#1ccfcf" size={22} />
            <div>
              <div className="field-label">Patienten-ID</div>
              <div className="field-value">{patient.id}</div>
            </div>
          </div>
        </div>
      </div>
      <PatientLabResultsCard patientId={patient.id} />
      <PatientHistoryCard patientId={patient.id} /> {/* Add this line */}
    </div>
  );
}