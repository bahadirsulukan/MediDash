// src/App.jsx
import React from 'react';
import'./pages/home.css';
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import {
  TodayAppointments,
  QuickActions,
  OpenTasks,
  LabResults,
  CurrentTasks
} from './pages/home'; // Importiere alle Komponenten

function App() {
  return (
    <Router>
      <div style={{ display: 'flex', width: '100vw',}}>
        <Sidebar />
        <div style={{ marginLeft: 270, flex: 1, minHeight: '100vh', background: '#f4f4f4' }}>
          <Header />
          <div style={{ padding: 24, marginTop: 0 }}>
            <Routes>
              <Route
                  path="/"
                  element={
                    <div className="dashboard-container">
                      <TodayAppointments />
                      <QuickActions />
                      <OpenTasks />
                      <LabResults />
                      <CurrentTasks />
                    </div>
                  }
              />
              <Route
                  path="/appointments"
                  element={
                    <div className="">
                    </div>
                  }
              />
              <Route
                  path="/appointments"
                  element={
                    <div className="">
                    </div>
                  }
              />
              <Route
                  path="/appointments"
                  element={
                    <div className="">
                    </div>
                  }
              />
              <Route
                  path="/appointments"
                  element={
                    <div className="">
                    </div>
                  }
              />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;
