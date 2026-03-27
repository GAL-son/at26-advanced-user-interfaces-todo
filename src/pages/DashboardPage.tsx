import React from "react";
import { Grid, Box, Typography } from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import ListAltIcon from "@mui/icons-material/ListAlt";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import { StatsCard } from "src/components/dashboard/StatsCard";
import { useTodo } from "../context/TodoContext";

export const DashboardPage: React.FC = () => {
  const { todos } = useTodo();

  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <Box sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom fontWeight={700}>
        Twoje Statystyki
      </Typography>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, sm: 4 }}>
          <StatsCard
            title="Wszystkie zadania"
            value={total}
            icon={ListAltIcon}
            color="primary.main"
            bgColor="primary.50" // Wykorzystujemy Twoją paletę z v4/MUI
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }}>
          <StatsCard
            title="Ukończone"
            value={completed}
            icon={CheckCircleOutlineIcon}
            color="success.main"
            bgColor="success.light" // MUI automatycznie dobierze jasny zielony
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }}>
          <StatsCard
            title="Postęp"
            value={`${progress}%`}
            icon={TrendingUpIcon}
            color="warning.main"
            bgColor="warning.light"
          />
        </Grid>
      </Grid>
    </Box>
  );
};
