import React, { useState } from "react";
import Sidebar from "../components/sidebar";
import Header from "../components/header";
import QuickActions from "../components/QuickActions";
import AktuelleAufgaben from "../components/AktuelleAufgaben";
import { Outlet } from "react-router-dom";

export default function MainLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [rightCollapsed, setRightCollapsed] = useState(false);

  const sidebarWidth = sidebarCollapsed ? 56 : 200;

  return (
    <div className="main-layout" style={{ display: "flex", width: "100vw" }}>
      <Sidebar collapsed={sidebarCollapsed} setCollapsed={setSidebarCollapsed} />
      <div
        className="main-content"
        style={{
          marginLeft: sidebarWidth,
          marginRight: 0,
          flex: 1,
          minHeight: "100vh",
          background: "#f4f4f4",
          transition: "margin-left 0.2s"
        }}
      >
        <Header />
        <div style={{ padding: 24 }}>
          <Outlet />
        </div>
      </div>
      <div className={`right-sidebar-container${rightCollapsed ? " collapsed" : ""}`}>
        <button
          className="right-sidebar-toggle"
          onClick={() => setRightCollapsed((c) => !c)}
          aria-label={rightCollapsed ? "Sidebar rechts öffnen" : "Sidebar rechts zuklappen"}
        >
          {rightCollapsed ? "◀" : "▶"}
        </button>
        {!rightCollapsed && (
          <div className="right-sidebar-content">
            <QuickActions />
            <AktuelleAufgaben />
          </div>
        )}
      </div>
    </div>
  );
}