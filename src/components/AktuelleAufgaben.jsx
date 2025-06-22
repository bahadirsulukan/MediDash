import React from "react";
import "./RightSidebar.css";

const tasks = [
  { time: "09:00", name: "John Doe", action: "Check-up" },
  { time: "09:15", name: "Maria Garcia", action: "Blutentnahme" },
  { time: "10:00", name: "John Doe", action: "Check-up" },
  { time: "10:45", name: "John Doe", action: "Check-up" },
  { time: "12:00", name: "John Doe", action: "Check-up" },
];

export default function AktuelleAufgaben() {
  return (
    <div className="rs-section rs-section-tasks">
      <div className="rs-title">Aktuelle Aufgaben</div>
      {tasks.map((task, idx) => (
        <React.Fragment key={task.time + task.name}>
          <div className="rs-task-row">
            <span className="rs-task-time">{task.time}</span>
            <span style={{ fontWeight: 600 }}>{task.name}</span>
            <span style={{ margin: "0 10px" }}>--&gt;</span>
            <span>{task.action}</span>
          </div>
          {idx < tasks.length - 1 && <hr className="rs-task-divider" />}
        </React.Fragment>
      ))}
    </div>
  );
}