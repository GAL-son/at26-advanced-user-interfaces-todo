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
        <Typography variant="body2" color="text.secondary">
          Pozostało zadań: <strong>{activeCount}</strong>
        </Typography>

        <ToggleButtonGroup
          value={currentFilter}
          exclusive
          onChange={handleChange}
          size="small"
          color="primary"
        >
          <ToggleButton value="all">Wszystkie</ToggleButton>
          <ToggleButton value="active">Aktywne</ToggleButton>
          <ToggleButton value="completed">Zakończone</ToggleButton>
        </ToggleButtonGroup>
      </Box>

      <Divider sx={{ mb: 2 }} />
    </Box>
  );
};
