import React from 'react';
import { useState } from 'react';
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
import Settings from './pages/settings';
import DocumentScan from './pages/document_list';

import AddPatient from './pages/add_patient';
import {Appointments} from './pages/appointments';
import MenuIcon from '@mui/icons-material/Menu';
import { CssBaseline, Box, Toolbar, AppBar, IconButton, Typography } from '@mui/material';
import RechnungPage from './pages/Rechnungen';
import DocumentList from './pages/document_list';
import DocumentUpload from './pages/document_upload';
import DescriptionIcon from '@mui/icons-material/Description';
import { Link } from "react-router-dom";


function App() {
    const [open, setOpen] = useState(true);
    return (
        <Router>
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
                                <div style={{ flex: 1, width: '100%', height: '100vh', marginLeft: 0 }}>
                                    <Appointments />
                                </div>
                            }
                        />
                        <Route path="/patients" element={<div className="">Patients</div>} />
                        <Route path="/invoices" element={<RechnungPage />} />
                        <Route path="/settings" element={<Settings />} />
                        <Route path="/add" element={<AddPatient />} />
                        <Route path="/document" element={<DocumentScan />} />
                        <Route path="/document-upload" element={<DocumentUpload />} />
                        <Route path="/documents" element={<DocumentList />} />
                    </Routes>
                </Box>
            </Box>
        </Router>
    );

}

export default App;