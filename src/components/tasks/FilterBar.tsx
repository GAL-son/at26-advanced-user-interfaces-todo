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
  // Obsługa zmiany (MUI ToggleButton przekazuje event i nową wartość)
  const handleChange = (
    _event: React.MouseEvent<HTMLElement>,
    newFilter: FilterType | null,
  ) => {
    // null sprawdzamy na wypadek, gdyby użytkownik kliknął w aktualnie wybrany filtr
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
        {/* Licznik z użyciem Typography */}
        <Typography variant="body2" color="text.secondary">
          Pozostało zadań: <strong>{activeCount}</strong>
        </Typography>

        {/* Grupa przycisków filtrowania */}
        <ToggleButtonGroup
          value={currentFilter}
          exclusive
          onChange={handleChange}
          size="small"
          color="primary" // Używa koloru brand.500 z muiTheme
        >
          <ToggleButton value="all">Wszystkie</ToggleButton>
          <ToggleButton value="active">Aktywne</ToggleButton>
          <ToggleButton value="completed">Zakończone</ToggleButton>
        </ToggleButtonGroup>
      </Box>

      {/* Estetyczna linia oddzielająca pod filtrami */}
      <Divider sx={{ mb: 2 }} />
    </Box>
  );
};
