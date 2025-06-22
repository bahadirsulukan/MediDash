import React from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Box,
  Tooltip,
} from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import HelpIcon from "@mui/icons-material/Help";
import ContactMailIcon from "@mui/icons-material/ContactMail";
import QuickActions from "./QuickActions";
import AktuelleAufgaben from "./AktuelleAufgaben";

const drawerWidth = 240;
const collapsedWidth = 60;

export default function RightSidebar({ open, onClose }) {
  const navItems = [
    { text: "Info", icon: <InfoIcon /> },
    { text: "Hilfe", icon: <HelpIcon /> },
    { text: "Kontakt", icon: <ContactMailIcon /> },
  ];

  return (
    <Drawer
      anchor="right"
      variant="permanent"
      open={open}
      sx={{
        width: open ? drawerWidth : collapsedWidth,
        flexShrink: 0,
        whiteSpace: "nowrap",
        transition: "width 0.3s",
        "& .MuiDrawer-paper": {
          width: open ? drawerWidth : collapsedWidth,
          boxSizing: "border-box",
          transition: "width 0.3s",
          overflowX: "hidden",
        },
      }}
    >
      <Toolbar />
      <Box sx={{ overflow: "auto" }}>
        <List>
          {navItems.map((item) => (
            <Tooltip
              title={!open ? item.text : ""}
              placement="left"
              key={item.text}
            >
              <ListItem button>
                <ListItemIcon>{item.icon}</ListItemIcon>
                {open && <ListItemText primary={item.text} />}
              </ListItem>
            </Tooltip>
          ))}
        </List>
      </Box>
      <div style={{ padding: 16 }}>
        <QuickActions />
        <AktuelleAufgaben />
      </div>
    </Drawer>
  );
}