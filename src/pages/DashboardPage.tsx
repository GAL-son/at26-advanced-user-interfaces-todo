import React from "react";
import { Box, Typography } from "@mui/material";
import { StatsGrid } from "src/components/dashboard/StatsGrid";
import { TaskTimeline } from "src/components/dashboard/TaskTimeline";

export const DashboardPage: React.FC = () => {
  return (
    <Box sx={{ py: 4 }}>
      <Typography variant="h1" component="h1" sx={{ fontSize: '2rem', mb: 3, fontWeight: 700 }}>
        Twoje Statystyki
      </Typography>

      <section aria-labelledby="stats-title">
        <h2 id="stats-title" className="sr-only">Statystyki użytkownika</h2>
        <StatsGrid />
      </section>

      <section aria-labelledby="timeline-title" className="mt-8">
        <h2 id="timeline-title" className="sr-only">Oś czasu zadań</h2>
        <TaskTimeline />
      </section>
    </Box>
  );
};