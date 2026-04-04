import React, { useState, useMemo } from "react";
import { Box, Typography } from "@mui/material";
import { useTodoContext } from "../context/TodoContext";
import { FilterType } from "../types/todo.types";
import { TodoInput } from "../components/TodoInput";
import { TodoList } from "../components/TodoList";
import { FilterBar } from "../components/FilterBar";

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
    <Box sx={{ maxWidth: 600, mx: "auto", py: 4 }}>
      <Typography
        variant="h4"
        component="h1"
        gutterBottom
        align="center"
        fontWeight={700}
      >
        Moje Zadania
      </Typography>

      <TodoInput onAdd={(title) => dispatch({ type: "ADD", payload: title })} />

      <FilterBar
        currentFilter={filter}
        onFilterChange={setFilter}
        activeCount={activeCount}
      />

      <TodoList
        todos={filteredTodos}
        onToggle={(id) => dispatch({ type: "TOGGLE", payload: id })}
        onDelete={(id) => dispatch({ type: "DELETE", payload: id })}
      />
    </Box>
  );
};
