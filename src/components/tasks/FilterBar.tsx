import React from "react";
import {
  Box,
  Typography,
  ToggleButton,
  ToggleButtonGroup,
  Divider,
} from "@mui/material";
import { FilterType } from "src/types/todo.types";

interface FilterBarProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  activeCount: number;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  currentFilter,
  onFilterChange,
  activeCount,
}) => {
  const handleChange = (
    _event: React.MouseEvent<HTMLElement>,
    newFilter: FilterType | null,
  ) => {
    if (newFilter !== null) {
      onFilterChange(newFilter);
    }
  };

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          py: 2,
        }}
      >
        <Typography 
          variant="body2" 
          color="text.secondary" 
          aria-live="polite"
        >
          Pozostało zadań: <strong>{activeCount}</strong>
        </Typography>

       
        <ToggleButtonGroup
          value={currentFilter}
          exclusive
          onChange={handleChange}
          size="small"
          color="primary"
          aria-label="Filtrowanie listy zadań"
        >
          <ToggleButton value="all" aria-label="Pokaż wszystkie zadania">
            Wszystkie
          </ToggleButton>
          <ToggleButton value="active" aria-label="Pokaż tylko zadania aktywne">
            Aktywne
          </ToggleButton>
          <ToggleButton value="completed" aria-label="Pokaż tylko zadania ukończone">
            Zakończone
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>

      <Divider sx={{ mb: 2 }} aria-hidden="true" />
    </Box>
  );
};