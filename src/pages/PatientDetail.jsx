import { useParams } from "react-router-dom";
import { appointmentStore } from "../data/AppointmentStore";
import { FaIdCard, FaBirthdayCake, FaHeartbeat, FaCalendarAlt, FaUser } from "react-icons/fa";
import "./PatientDetail.css";

export default function PatientDetail() {
  const { id } = useParams();
  // Suche zuerst im appointmentStore
  let patient = null;
  const appointment = appointmentStore.appointments.find(
    appt => String(appt.patient.id) === String(id)
  );
  if (appointment && appointment.patient) {
    patient = appointment.patient;
  } else {
    // Fallback: Suche im PatientStore
    patient = patientStore.getPatientById(Number(id));
  }

  if (!patient) return <div>Patient nicht gefunden.</div>;

  return (
    <div className="patient-detail-outer">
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
              <div className="field-label">Nächster Termin</div>
              <div className="field-value">
                {patient.naechsterTermin && patient.naechsterTermin.format
                  ? patient.naechsterTermin.format("DD.MM.YYYY")
                  : "—"}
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
    </div>
  );
}