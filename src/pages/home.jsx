import { useNavigate } from "react-router-dom";
import './home.css'; // Assuming you have a CSS file for styling

function TodayAppointments() {
  return (
    <div className="dashboard-card">
      <h2>Termine heute</h2>
      {/* ...content... */}
    </div>
  );
}


 function QuickActions() {
  return (
    <div className="dashboard-card">
      <h2>Quick Actions</h2>
      {/* ...content... */}
    </div>
  );
}

function OpenTasks() {
  return (
    <div className="dashboard-card">
      <h2>Offene Aufgaben</h2>
      {/* ...content... */}
    </div>
  );
}

function LabResults() {
  return (
    <div className="dashboard-card">
      <h2>Ausstehende Laborergebnisse</h2>
      {/* ...content... */}
    </div>
  );
}

function CurrentTasks() {
  return (
    <div className="dashboard-card">
      <h2>Aktuelle Aufgaben</h2>
      {/* ...content... */}
    </div>
  );
}

export default function Home() {
  return (
    <div className="dashboard-container">
      <TodayAppointments />
      <QuickActions />
      <OpenTasks />
      <LabResults />
      <CurrentTasks />
    </div>
  );
}