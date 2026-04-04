import React from "react";
import { useTheme } from "src/context/TodoContext";
import { Link } from "react-router-dom";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  Divider,
  IconButton,
  Avatar
} from "@mui/material";

import ListAltIcon from "@mui/icons-material/ListAlt";
import DashboardIcon from "@mui/icons-material/Dashboard";
import SettingsIcon from "@mui/icons-material/Settings";

import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";

import { useUser } from "src/context/TodoContext";

const drawerWidth = 240;

export const SideBar: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const {userAvatar} = useUser();
  const menuItems = [
      { text: "Dashboard", icon: <DashboardIcon />, path: "/dashboard" },
      { text: "Zadania", icon: <ListAltIcon />, path: "/" },
    { text: 'Ustawienia', icon: <SettingsIcon />, path: '/settings' },
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
        },
      }}
    >
      <Toolbar className="flex flex-col py-6 gap-2">
        <Avatar 
          src={userAvatar} 
          sx={{ width: 64, height: 64, mb: 1, border: '2px solid #1565C0' }} 
        />
        <Typography variant="h6" fontWeight={700}>TodoApp</Typography>
      </Toolbar>
      <Divider />
      <List>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton component={Link} to={item.path}>
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      {/* <Box sx={{ mt: "auto", p: 2, textAlign: "center" }}>
        <IconButton
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        >
          {theme === "dark" ? <Brightness7Icon /> : <Brightness4Icon />}
        </IconButton>
      </Box> */}
    </Drawer>
  );
};
