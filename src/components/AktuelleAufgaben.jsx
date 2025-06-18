import React, { useState } from "react";

export default function AktuelleAufgaben() {
  const [collapsed, setCollapsed] = useState(false);
  const tasks = [
    { time: "09:00", name: "John Doe", action: "Check-up" },
    { time: "09:15", name: "Maria Garcia", action: "Blutentnahme" },
    { time: "10:00", name: "John Doe", action: "Check-up" },
    { time: "10:45", name: "John Doe", action: "Check-up" },
  ];

  return (
    <div className={`side-box aktuelle-aufgaben-box${collapsed ? " collapsed" : ""}`}>
      <div className="side-box-header">
        <h2 className="aufgaben-title">{!collapsed && "Aktuelle Aufgaben"}</h2>
        <button
          className="side-box-toggle"
          onClick={() => setCollapsed((c) => !c)}
          aria-label={collapsed ? "Aktuelle Aufgaben ausklappen" : "Aktuelle Aufgaben zuklappen"}
        >
          {collapsed ? "◀" : "▶"}
        </button>
      </div>
      {!collapsed && (
        <ul className="aufgaben-list">
          {tasks.map((task, idx) => (
            <li className="aufgaben-item" key={idx}>
              <span className="aufgaben-time">{task.time}</span>
              <span className="aufgaben-name">{task.name}</span>
              <span className="aufgaben-arrow">→</span>
              <span className="aufgaben-action">{task.action}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}