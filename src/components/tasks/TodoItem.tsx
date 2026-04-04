import React from "react";
import {
  ListItem,
  ListItemText,
  ListItemIcon,
  Checkbox,
  IconButton,
  Chip
} from '@mui/material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { Todo } from "../../types/todo.types";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  isLast: boolean; // Dodajemy prop, aby wiedzieć, czy rysować linię (divider)
}

export const TodoItem: React.FC<TodoItemProps> = ({
  todo,
  onToggle,
  onDelete,
  isLast
}) => {
  return (
    <ListItem
      divider={!isLast} // Linia oddzielająca, jeśli to nie jest ostatni element
      sx={{
        bgcolor: todo.completed ? 'action.hover' : 'background.paper',
        transition: 'background-color 0.2s',
      }}
      secondaryAction={
        <IconButton
          edge="end"
          color="error"
          onClick={() => onDelete(todo.id)}
          aria-label="Usuń zadanie"
        >
          <DeleteOutlineIcon />
        </IconButton>
      }
    >
      <ListItemIcon>
        <Checkbox
          edge="start"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          disableRipple
        />
      </ListItemIcon>

      <ListItemText
        primary={todo.title} // lub todo.title, zależnie od Twojego interfejsu
        sx={{
          textDecoration: todo.completed ? 'line-through' : 'none',
          color: todo.completed ? 'text.disabled' : 'text.primary',
        }}
      />

      {todo.completed && (
        <Chip 
          label="Ukończone" 
          size="small" 
          color="success" 
          sx={{ mr: 1 }} 
        />
      )}
    </ListItem>
  );
};