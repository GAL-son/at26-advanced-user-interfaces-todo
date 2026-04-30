import React from "react";
import { Grid } from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import ListAltIcon from "@mui/icons-material/ListAlt";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import { StatsCard } from "./StatsCard";
import { useTodoContext } from "../../context/TodoContext";

export const StatsGrid: React.FC = () => {
  const { todos } = useTodoContext();

  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <section aria-label="Statystyki zadań">
      <Grid container spacing={3} role="list">
        
        <Grid size={{ xs: 12, sm: 4 }} role="listitem">
          <StatsCard
            title="Wszystkie zadania"
            value={total}
            icon={ListAltIcon}
            color="primary.main"
            bgColor="primary.50"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }} role="listitem">
          <StatsCard
            title="Ukończone"
            value={completed}
            icon={CheckCircleOutlineIcon}
            color="success.main"
            bgColor="success.light"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }} role="listitem">
          <StatsCard
            title="Postęp"
            value={`${progress}%`}
            icon={TrendingUpIcon}
            color="warning.main"
            bgColor="warning.light"
          />
        </Grid>
        
      </Grid>
    </section>
  );
};