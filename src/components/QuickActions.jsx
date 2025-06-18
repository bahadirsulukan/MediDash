import React, { useState } from "react";

export default function QuickActions() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={`side-box quick-actions-box${collapsed ? " collapsed" : ""}`}>
      <div className="side-box-header">
        <h2 className="quick-actions-title">{!collapsed && "Quick Actions"}</h2>
        <button
          className="side-box-toggle"
          onClick={() => setCollapsed((c) => !c)}
          aria-label={collapsed ? "Quick Actions ausklappen" : "Quick Actions zuklappen"}
        >
          {collapsed ? "◀" : "▶"}
        </button>
      </div>
      {!collapsed && (
        <div className="quick-actions-btns">
          <button>Patientenverwaltung</button>
          <button>Terminverwaltung</button>
          <button>Dokument scannen</button>
        </div>
      )}
    </div>
  );
}