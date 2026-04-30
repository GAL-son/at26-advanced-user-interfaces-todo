import React from "react";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { Todo } from "src/types/todo.types";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  isLast: boolean;
}

export const TodoItemTailwind: React.FC<TodoItemProps> = ({
  todo,
  onToggle,
  onDelete,
}) => {
  return (
    <div
      className={`flex flex-col @md:flex-row @md:items-center p-4 transition-colors duration-200 gap-3 h-full ${
        todo.completed ? "bg-bg-default/50" : "bg-bg-paper"
      }`}
    >
      <div className="flex items-start flex-1 min-w-0 overflow-hidden">
        <div className="flex items-center h-5 mt-0.5 mr-3 shrink-0">
          <input
            type="checkbox"
            aria-label={`Oznacz zadanie "${todo.title}" jako ${
              todo.completed ? "nieukończone" : "ukończone"
            }`}
            checked={todo.completed}
            onChange={() => onToggle(todo.id)}
            className="w-5 h-5 rounded border-gray-300 dark:border-gray-600 dark:bg-gray-800 text-brand-main focus:ring-brand-light cursor-pointer transition-all"
          />
        </div>

        <p
          className={`text-fluid-body font-medium leading-relaxed wrap-break-word overflow-hidden ${
            todo.completed
              ? "line-through text-text-muted"
              : "text-text-primary"
          }`}
        >
          {todo.title}
        </p>
      </div>

      <div className="flex items-center justify-between @md:justify-end gap-3 pt-2 @md:pt-0 border-t @md:border-t-0 border-gray-100 dark:border-gray-800 shrink-0">
        {todo.completed && (
          <span className="px-2 py-0.5 text-fluid-small font-bold uppercase tracking-wider text-success bg-green-50 dark:bg-success/10 border border-green-200 dark:border-success/30 rounded-full">
            Ukończone
          </span>
        )}

        <button
          onClick={() => onDelete(todo.id)}
          aria-label={`Usuń zadanie "${todo.title}"`}
          className="p-2 text-fluid-small text-gray-400 hover:text-error hover:bg-red-50 hover:dark:bg-error/10 rounded-lg transition-all bg-gray-50 dark:bg-gray-800 @md:bg-transparent"
        >
          <div className="flex items-center gap-1">
            <DeleteOutlineIcon fontSize="small" aria-hidden="true" />
            <span className="font-medium @md:hidden">Usuń</span>
          </div>
        </button>
      </div>
    </div>
  );
};
