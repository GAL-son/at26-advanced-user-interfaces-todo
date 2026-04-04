import React from "react";
import { Box, Typography } from "@mui/material";
import { StatsGrid } from "src/components/dashboard/StatsGrid";
import { TaskTimeline } from "src/components/dashboard/TaskTimeline";

export const DashboardPage: React.FC = () => {
  return (
    <Box sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom fontWeight={700}>
        Twoje Statystyki
      </Typography>

      <StatsGrid />
      <TaskTimeline />
    </Box>
  );
};
