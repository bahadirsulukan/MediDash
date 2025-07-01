import React, { useState } from 'react';
import './pages/home.css';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Sidebar from './components/sidebar';

import {
  TodayAppointments,
  QuickActions,
  OpenTasks,
  LabResults,
  CurrentTasks
} from './pages/home';
import Settings from './pages/settings';
import DocumentScan from './pages/document_list';
import AddPatientDialog from './components/addPatientDialog';
import { Appointments } from './pages/appointments';
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import {
  CssBaseline, Box, Toolbar, AppBar,
  IconButton, Typography
} from '@mui/material';
import RechnungList from './pages/Rechnungliste';
import RechnungUpload from './pages/Rechnungen';
import DocumentList from './pages/document_list';
import DocumentUpload from './pages/document_upload';
import PatientDetail from './pages/PatientDetail';
import RightSidebar from './components/RightSidebar';
import { useDarkMode } from "./context/DarkModeContext";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { InvoicesProvider } from './context/InvoicesContext';
import AddAppointment from "./pages/AddAppointment";
import DeletedDocuments from "./pages/deleted_documents";
import AddLabResult from "./pages/AddLabResult";
import PatientsPage from "./pages/patients";
import AddHistoryEntry from "./components/AddHistoryEntry";


function AppContent({ darkMode, setDarkMode }) {
    const location = useLocation();
    const state = location.state;
    return (
        <>
            <Routes location={state?.backgroundLocation || location}>
                {/* All your normal routes go here */}
                <Route
                    path="/"
                    element={
                        <div className="dashboard-container">
                            <TodayAppointments />
                            <OpenTasks />
                            <LabResults />
                        </div>
                    }
                />
                <Route path="/appointments" element={
                    <div style={{
                        flex: 1,
                        width: '100%',
                        height: '100vh',
                        marginLeft: 0,
                        marginTop: '85px'
                    }}>
                        <Appointments />
                    </div>
                } />
                <Route path="/patients" element={<PatientsPage />} />
                <Route path="/settings" element={<Settings darkMode={darkMode} setDarkMode={setDarkMode} />} />
                <Route path="/deleted-documents" element={<DeletedDocuments />} />
                <Route path="/lab-request" element={<AddLabResult />} />
                <Route path="/patient/:id" element={<PatientDetail />} />
                <Route path="/add-history" element={<AddHistoryEntry />} />
                
                {/* ✅ Dokumente */}
                <Route path="/document" element={<DocumentScan />} />
                <Route path="/document-upload" element={<DocumentUpload />} />
                <Route path="/documents" element={<DocumentList />} />

                {/* ✅ Rechnungen */}
                <Route path="/invoices" element={<RechnungList />} />
                <Route path="/rechnung-upload" element={<RechnungUpload />} />
                {/* ... other routes like before */}
            </Routes>

            {/* Modal routes */}
            {state?.backgroundLocation && (
                <Routes>
                    <Route path="/add-appointment" element={<AddAppointment />} />
                    <Route path="/add-patient" element={<AddPatientDialog />} />
                    {/* Add more modal routes here if needed */}
                </Routes>
            )}
        </>
    );
}

function App() {
  const { darkMode, setDarkMode } = useDarkMode();
  const [open, setOpen] = useState(false);
  const [rightOpen, setRightOpen] = useState(false);

  const theme = createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
      primary: { main: "#1ccfcf", light: "#e0f7fa" },
      background: {
        default: darkMode ? "#181c20" : "#f7f7f7",
        paper: darkMode ? "#23272c" : "#fff",
        content: '#F9FAFB'
      },
      text: {
        primary: darkMode ? "#f5f5f5" : "#222"
      }
    }
  });

  return (
    <Router>
      <ThemeProvider theme={theme}>
        <InvoicesProvider> {/* Für Rechnungen */}
          <Box sx={{ display: 'flex', width: '100vw' }}>
            <CssBaseline />

            {/* AppBar */}
            <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
              <Toolbar>
                <IconButton
                  color="inherit"
                  edge="start"
                  onClick={() => setOpen(!open)}
                  sx={{ mr: 2 }}
                >
                  <MenuIcon />
                </IconButton>
                <Typography variant="h6" noWrap>
                  MediDash
                </Typography>
                <IconButton
                  color="inherit"
                  edge="end"
                  sx={{ ml: 'auto', display: 'flex', alignItems: 'center' }}
                  onClick={() => setRightOpen(!rightOpen)}
                >
                  <ChevronLeftIcon />
                  <Typography variant="body1" sx={{ ml: 1 }}>
                    Right Sidebar
                  </Typography>
                </IconButton>
              </Toolbar>
            </AppBar>

            {/* Sidebar */}
            <Sidebar open={open}  />

            {/* Hauptinhalt */}
            <Box
              component="main"
              sx={{
                flexGrow: 1,
                backgroundColor: theme.palette.background.content,
                p: 3,
                transition: 'margin 0.3s',
                minHeight: '100vh',
                minWidth: '100wh'
              }}
            >
              <Toolbar />
                <AppContent darkMode={darkMode} setDarkMode={setDarkMode} />
            </Box>

            <RightSidebar open={rightOpen} onClose={() => setRightOpen(false)} />
          </Box>
        </InvoicesProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;
