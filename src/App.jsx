import React from 'react';
import { useState } from 'react';
import'./pages/home.css';
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Sidebar from './components/sidebar';
import Header from './components/header';
import {
  TodayAppointments,
  QuickActions,
  OpenTasks,
  LabResults,
  CurrentTasks
} from './pages/home'; // Importiere alle Komponenten
import Settings from './pages/settings';
import DocumentScan from './pages/document_list';

import AddPatient from './pages/add_patient';
import {Appointments} from './pages/appointments';
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import { CssBaseline, Box, Toolbar, AppBar, IconButton, Typography } from '@mui/material';
import RechnungPage from './pages/Rechnungen';
import DocumentList from './pages/document_list';
import DocumentUpload from './pages/document_upload';
import DescriptionIcon from '@mui/icons-material/Description';
import { Link } from "react-router-dom";
import { useDarkMode } from "./context/DarkModeContext";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import RightSidebar from './components/RightSidebar';
import PatientDetail from "./pages/PatientDetail";
import AddAppointment from "./pages/AddAppointment";
import DeletedDocuments from "./pages/deleted_documents";
import AddLabResult from "./pages/AddLabResult";
import PatientsPage from "./pages/patients";

function App() {
    const { darkMode, setDarkMode } = useDarkMode();
    const [open, setOpen] = useState(false);
    const [rightOpen, setRightOpen] = useState(false); // <-- add this
    const theme = createTheme({
      palette: {
        mode: darkMode ? "dark" : "light",
        primary: { main: "#1ccfcf" },
        background: {
          default: darkMode ? "#181c20" : "#f7f7f7",
          paper: darkMode ? "#23272c" : "#fff"
        },
        text: {
          primary: darkMode ? "#f5f5f5" : "#222"
        }
      }
    });

    return (
        <Router>
            <ThemeProvider theme={theme}>
            <Box sx={{ display: 'flex', width: '100vw' }}>
                <CssBaseline />

                {/* AppBar */}
                <AppBar
                    position="fixed"
                    sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}
                >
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
                        {/* Add this IconButton to the right */}
                        <IconButton
                            color="inherit"
                            edge="end"
                            sx={{ ml: 'auto' }}
                            onClick={() => setRightOpen(!rightOpen)}
                        >
                            <ChevronLeftIcon /> {/* or any icon you prefer */}
                        </IconButton>
                    </Toolbar>
                </AppBar>

                {/* Sidebar */}
                <Sidebar open={open} />
                {/* Main content */}
                <Box
                    component="main"
                    sx={{
                        flexGrow: 1,
                        backgroundColor: '#F9FAFB',
                        p: 3,
                        transition: 'margin 0.3s',
                        minHeight: '100vh',
                        minWidth:'100wh'
                    }}
                >
                    <Toolbar /> {/* für AppBar offset */}
                    <Routes>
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
                        <Route
                            path="/appointments"
                            element={
                                <div style={{
                                    flex: 1,
                                    width: '100%',
                                    height: '100vh',
                                    marginLeft: 0,
                                    marginTop: '85px'
                                }}>
                                    <Appointments />
                                </div>
                            }
                        />
                        <Route path="/patients" element={<PatientsPage />} />
                        <Route path="/invoices" element={<RechnungPage />} />
                        <Route
                            path="/settings"
                            element={<Settings darkMode={darkMode} setDarkMode={setDarkMode} />}
                        />
                        <Route path="/add-patient" element={<AddPatient />} />
                        <Route path="/document" element={<DocumentScan />} />
                        <Route path="/document-upload" element={<DocumentUpload />} />
                        <Route path="/documents" element={<DocumentList />} />
                        <Route path="/patient/:id" element={<PatientDetail />} />
                        <Route path="/add-appointment" element={<AddAppointment />} />
                        <Route path="/deleted-documents" element={<DeletedDocuments />} />
                        <Route path="/lab-request" element={<AddLabResult />} />
                    </Routes>
                </Box>
                <RightSidebar open={rightOpen} onClose={() => setRightOpen(false)} />
            </Box>
            </ThemeProvider>
        </Router>
    );

}

export default App;