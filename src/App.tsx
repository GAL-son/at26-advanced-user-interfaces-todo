import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Box, CssBaseline } from "@mui/material";

import { SideBar } from "src/components/SideBar";
import { TasksPage } from "src/pages/TasksPage";
import { DashboardPage } from "src/pages/DashboardPage";
import { SettingsPage } from "./pages/SettingsPage";
import { RegisterPage } from "./pages/RegisterPage";
import { ProtectedRoute } from "./routing/ProtectedRoute";
import { useUser } from "./context/TodoContext";

const App: React.FC = () => {
  const { isLoggedIn } = useUser();

  return (
    <Router>
      <CssBaseline />
      <Routes>
        <Route 
          path="/register" 
          element={isLoggedIn ? <Navigate to="/" replace /> : <RegisterPage />} 
        />
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <Box sx={{ display: "flex" }}>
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
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </Box>
              </Box>
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
};

export default App;