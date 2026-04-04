import React from "react";
import { List, Typography, Paper } from "@mui/material";
import { TodoItem } from "./TodoItem";
import { Todo } from "../../types/todo.types";

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TodoList: React.FC<TodoListProps> = ({
  todos,
  onToggle,
  onDelete,
}) => {
  if (todos.length === 0) {
    return (
      <Typography color="text.secondary" textAlign="center" sx={{ mt: 4 }}>
        Twoja lista zadań jest pusta. Odpocznij! ☕
      </Typography>
    );
  }

  return (
    <Paper variant="outlined" sx={{ mt: 2, overflow: "hidden" }}>
      <List disablePadding>
        {todos.map((todo, idx) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
            isLast={idx === todos.length - 1} // Przekazujemy informację o ostatnim elemencie
          />
        ))}
      </List>
    </Paper>
  );
};
