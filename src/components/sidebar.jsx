import React from 'react';
import {
    Drawer,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Toolbar,
    Box,
    Tooltip
} from '@mui/material';
import InboxIcon from '@mui/icons-material/Inbox';
import PeopleIcon from '@mui/icons-material/People';
import EventIcon from '@mui/icons-material/Event';
import ReceiptIcon from '@mui/icons-material/Receipt';
import SettingsIcon from '@mui/icons-material/Settings';
import DescriptionIcon from '@mui/icons-material/Description';
import { Link, useLocation } from 'react-router-dom';

const drawerWidth = 240;
const collapsedWidth = 60;

export default function Sidebar({ open }) {
    const location = useLocation();

    const navItems = [
        { text: 'Dashboard', icon: <InboxIcon />, path: '/' },
        { text: 'Termine', icon: <EventIcon />, path: '/appointments' },
        { text: 'Patienten', icon: <PeopleIcon />, path: '/patients' },
        { text: 'Rechnungen', icon: <ReceiptIcon />, path: '/invoices' },
        { text: 'Dokumente', icon: <DescriptionIcon />, path: '/document' },
        { text: 'Einstellungen', icon: <SettingsIcon />, path: '/settings' }
    ];

    return (
        <Drawer
            variant="permanent"
            open={open}
            sx={{
                width: open ? drawerWidth : collapsedWidth,
                flexShrink: 0,
                whiteSpace: 'nowrap',
                transition: 'width 0.3s',
                '& .MuiDrawer-paper': {
                    width: open ? drawerWidth : collapsedWidth,
                    boxSizing: 'border-box',
                    transition: 'width 0.3s',
                    overflowX: 'hidden',
                },
            }}
        >
            <Toolbar />
            <Box sx={{ overflow: 'auto' }}>
                <List>
                    {navItems.map((item) => (
                        <Tooltip title={!open ? item.text : ''} placement="right" key={item.text}>
                            <ListItem
                                button
                                component={Link}
                                to={item.path}
                                selected={location.pathname === item.path}

                            >
                                <ListItemIcon>{item.icon}</ListItemIcon>
                                    {open && <ListItemText primary={item.text} primaryTypographyProps={{
                                        fontFamily: 'Inter, Roboto, sans-serif',
                                        fontSize: '1.4rem',
                                        fontWeight: location.pathname === item.path ? 700 : 500,
                                        letterSpacing: '0.3px',
                                        color: '#008C9E',
                                    }}
                                     />}
                            </ListItem>
                        </Tooltip>
                    ))}
                </List>
            </Box>
        </Drawer>
    );
}