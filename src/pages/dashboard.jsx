import React from 'react';
import './Dashboard.css';

export default function Dashboard() {
  return (
    <div className="dashboard-container">
      <div className="dashboard-row">
        <div className="dashboard-card">Termine heute</div>
        <div className="dashboard-card">Quick Actions</div>
      </div>
      <div className="dashboard-row">
        <div className="dashboard-card">Offene Aufgaben</div>
        <div className="dashboard-card">Ausstehende Laborergebnisse</div>
        <div className="dashboard-card">Aktuelle Aufgaben</div>
      </div>
    </div>
  );
}