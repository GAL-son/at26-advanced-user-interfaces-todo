import React from "react";
import { Todo } from "../types/todo.types";

// Definicja kontraktu dla propsów - Strict TypeScript
interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({
  todo,
  onToggle,
  onDelete,
}) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        padding: "8px",
        gap: "12px",
        borderBottom: "1px solid #ddd",
      }}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <span
        style={{
          flex: 1,
          textDecoration: todo.completed ? "line-through" : "none",
          color: todo.completed ? "#aaa" : "#000",
          transition: "all 0.2s ease",
        }}
      >
        {todo.title}
      </span>
      <button
        onClick={() => onDelete(todo.id)}
        style={{ color: "red", cursor: "pointer" }}
      >
        Usuń
      </button>
    </div>
  );
};
