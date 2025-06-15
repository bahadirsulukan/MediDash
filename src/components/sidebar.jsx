import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Box
} from '@mui/material';
import InboxIcon from '@mui/icons-material/Inbox';
import PeopleIcon from '@mui/icons-material/People';
import EventIcon from '@mui/icons-material/Event';
import ReceiptIcon from '@mui/icons-material/Receipt';
import SettingsIcon from '@mui/icons-material/Settings';
import { Link, useLocation } from 'react-router-dom';

const drawerWidth = 240;

export default function Sidebar({ open }) {
  const location = useLocation();

  const navItems = [
    { text: 'Dashboard', icon: <InboxIcon />, path: '/' },
    { text: 'Appointments', icon: <EventIcon />, path: '/appointments' },
    { text: 'Patients', icon: <PeopleIcon />, path: '/patients' },
    { text: 'Invoices', icon: <ReceiptIcon />, path: '/invoices' },
    { text: 'Settings', icon: <SettingsIcon />, path: '/settings' }
  ];

  return (
      <Drawer
          variant="persistent"
          anchor="left"
          open={open}
          sx={{
            width: drawerWidth,
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              width: drawerWidth,
              boxSizing: 'border-box'
            }
          }}
      >
        <Toolbar />
        <Box sx={{ overflow: 'auto' }}>
          <List>
            {navItems.map((item) => (
                <ListItem
                    button
                    key={item.text}
                    component={Link}
                    to={item.path}
                    selected={location.pathname === item.path}
                >
                  <ListItemIcon>{item.icon}</ListItemIcon>
                  <ListItemText primary={item.text} />
                </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
  );
}