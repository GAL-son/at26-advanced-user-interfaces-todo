import React, { useState, useMemo } from "react";
import { Box, Typography } from "@mui/material";
import { useTodoContext } from "src/context/TodoContext";
import { FilterType } from "src/types/todo.types";
import { FilterBar } from "src/components/tasks/FilterBar";
import { TodoInputTailwind } from "src/components/tasks/TodoInputTailwind";
import { TodoListTailwind } from "src/components/tasks/TodoListTailwind";

export const TasksPage: React.FC = () => {
  const { todos, dispatch } = useTodoContext();
  const [filter, setFilter] = useState<FilterType>("all");

  const filteredTodos = useMemo(() => {
    return todos.filter((todo) => {
      if (filter === "active") return !todo.completed;
      if (filter === "completed") return todo.completed;
      return true;
    });
  }, [todos, filter]);

  const activeCount = todos.filter((t) => !t.completed).length;

  return (
    <Box
      component="main"
      sx={{
        width: "100%",
        maxWidth: { xs: "100%", md: 720, lg: 1100 },
        mx: "auto",
        py: 4,
        px: { xs: 2, sm: 0 },
      }}
    >
      <div className="sr-only" aria-live="polite">
        Wyświetlono listę:{" "}
        {filter === "all"
          ? "wszystkie zadania"
          : filter === "active"
            ? "zadania aktywne"
            : "zadania ukończone"}
      </div>

      <Typography
        variant="h1" 
        sx={{
          fontSize: "2.125rem",
          mb: 3,
          fontWeight: 700,
          textAlign: "center",
        }}
      >
        Moje Zadania
      </Typography>

      <TodoInputTailwind
        onAdd={(title) => dispatch({ type: "ADD", payload: title })}
      />

      <section aria-label="Filtrowanie zadań" className="mt-4">
        <FilterBar
          currentFilter={filter}
          onFilterChange={setFilter}
          activeCount={activeCount}
        />
      </section>

      <section aria-label="Lista zadań" className="mt-6">
        <TodoListTailwind
          todos={filteredTodos}
          onToggle={(id) => dispatch({ type: "TOGGLE", payload: id })}
          onDelete={(id) => dispatch({ type: "DELETE", payload: id })}
        />
      </section>
    </Box>
  );
};
