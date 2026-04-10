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
        <Avatar
          src={userAvatar}
          sx={{ width: 64, height: 64, mb: 1, border: "2px solid #1565C0" }}
        />
        <Typography variant="h6" fontWeight={700}>
          TodoApp
        </Typography>
      </Toolbar>
      <Divider />
      <List>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton
              component={Link}
              to={item.path}
              onClick={() => setMobileOpen(false)}
            >
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </div>
  );

  return (
    <>
      {/* 1. APP BAR DLA MOBILE (Hamburger) */}
      <AppBar
        position="fixed"
        sx={{
          display: { lg: "none" }, // Ukryj na desktopie (>1024px wg Twoich wytycznych)
          bgcolor: "brand.main",
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div">
            TodoApp
          </Typography>
        </Toolbar>
      </AppBar>

      {/* 2. DRAWER MOBILNY (Temporary) */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }} // Lepsza wydajność na mobile
        sx={{
          display: { xs: "block", lg: "none" },
          "& .MuiDrawer-paper": { width: drawerWidth, boxSizing: "border-box" },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* 3. DRAWER DESKTOPOWY (Permanent) */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", lg: "block" }, // Pokaż tylko powyżej 1024px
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
