import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import {
  TodayAppointments,
  QuickActions,
  OpenTasks,
  LabResults,
  CurrentTasks
} from './pages/home';
import RechnungPage from './pages/Rechnungen';

function App() {
  return (
    <Router>
      <div style={{ display: 'flex', width: '100vw' }}>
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
              <Route path="/invoices" element={<RechnungPage />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;
