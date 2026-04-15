import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";
import {
  Box,
  CssBaseline,
} from "@mui/material";

import { SideBar } from "src/components/SideBar";
import { TasksPage } from "src/pages/TasksPage";
import { DashboardPage } from "src/pages/DashboardPage";
import { SettingsPage } from "./pages/SettingsPage";

const App: React.FC = () => {
  return (
    <Router>
      <Box sx={{ display: "flex" }}>
        <CssBaseline />
        <SideBar />
        
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: 3,
            bgcolor: "background.default",
            minHeight: "100vh",
            width: { lg: `calc(100% - ${240}px)` },
            mt: { xs: 8, lg: 0 },
          }}
        >
          <Routes>
            <Route path="/" element={<TasksPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </Box>
      </Box>
    </Router>
  );
};

export default App;
