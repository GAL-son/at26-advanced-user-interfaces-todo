import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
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
  Avatar,
  AppBar,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import ListAltIcon from "@mui/icons-material/ListAlt";
import DashboardIcon from "@mui/icons-material/Dashboard";
import SettingsIcon from "@mui/icons-material/Settings";

import { useUser } from "src/context/TodoContext";

const drawerWidth = 240;

export const SideBar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { userAvatar } = useUser();
  const menuItems = [
    { text: "Dashboard", icon: <DashboardIcon />, path: "/dashboard" },
    { text: "Zadania", icon: <ListAltIcon />, path: "/" },
    { text: "Ustawienia", icon: <SettingsIcon />, path: "/settings" },
  ];

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawerContent = (
    <div>
      <Toolbar className="flex flex-col py-6 gap-2">
        {/* Avatar nie niesie treści informacyjnej - aria-hidden="true" */}
        <Avatar
          src={userAvatar}
          alt="Avatar użytkownika"
          aria-hidden="true"
          sx={{ width: 64, height: 64, mb: 1, border: "2px solid #1565C0" }}
        />
        <Typography variant="h6" fontWeight={700}>
          TodoApp
        </Typography>
      </Toolbar>
      <Divider />
      
      {/* PUNKT A: Semantyczne oznaczenie nawigacji */}
      <nav aria-label="Nawigacja główna aplikacji">
        <List>
          {menuItems.map((item) => (
            <ListItem key={item.text} disablePadding>
              <ListItemButton
                component={Link}
                to={item.path}
                onClick={() => setMobileOpen(false)}
              >
                <ListItemIcon aria-hidden="true">{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </nav>
    </div>
  );

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          display: { lg: "none" },
          bgcolor: "brand.main",
        }}
      >
        <Toolbar>
          {/* PUNKT B: aria-label dla przycisku ikony */}
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2 }}
            aria-label="Otwórz menu nawigacji"
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div">
            TodoApp
          </Typography>
        </Toolbar>
      </AppBar>

      {/* PUNKT A i B: Label dla Drawera, aby czytnik wiedział, co to za region */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        aria-label="Menu boczne"
        sx={{
          display: { xs: "block", lg: "none" },
          "& .MuiDrawer-paper": { width: drawerWidth, boxSizing: "border-box" },
        }}
      >
        {drawerContent}
      </Drawer>

      <Drawer
        variant="permanent"
        aria-label="Menu boczne"
        sx={{
          display: { xs: "none", lg: "block" },
          width: drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": { width: drawerWidth, boxSizing: "border-box" },
        }}
        open
      >
        {drawerContent}
      </Drawer>
    </>
  );
};