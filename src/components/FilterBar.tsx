import React from "react";
import { FilterType } from "../types/todo.types";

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
  // Wspólny styl dla przycisków
  const getButtonStyle = (filter: FilterType): React.CSSProperties => ({
    padding: "5px 12px",
    margin: "0 5px",
    cursor: "pointer",
    borderRadius: "4px",
    border: "1px solid #ccc",
    // Warunkowe tło i kolor tekstu dla aktywnego filtru
    backgroundColor: currentFilter === filter ? "#007bff" : "#fff",
    color: currentFilter === filter ? "#fff" : "#000",
    fontWeight: currentFilter === filter ? "bold" : "normal",
    transition: "all 0.2s ease",
  });

  const containerStyle: React.CSSProperties = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 0",
    borderBottom: "2px solid #eee",
    marginBottom: "10px",
  };

  return (
    <div style={containerStyle}>
      {/* Licznik aktywnych zadań */}
      <span style={{ fontSize: "0.9rem", color: "#666" }}>
        Pozostało: <strong>{activeCount}</strong>
      </span>

      {/* Grupa przycisków filtrowania */}
      <div>
        <button
          style={getButtonStyle("all")}
          onClick={() => onFilterChange("all")}
        >
          Wszystkie
        </button>
        <button
          style={getButtonStyle("active")}
          onClick={() => onFilterChange("active")}
        >
          Aktywne
        </button>
        <button
          style={getButtonStyle("completed")}
          onClick={() => onFilterChange("completed")}
        >
          Zakończone
        </button>
      </div>
    </div>
  );
};
