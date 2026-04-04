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
    <li
      className={`flex items-center px-4 py-3 transition-colors duration-200 border-b dark:border-gray-800 ${
        todo.completed ? "bg-bg-default" : "bg-bg-paper"
      }`}
    >
      <div className="flex items-center mr-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          /* DODANO: dark:border-gray-600 dark:bg-gray-800 */
          className="w-5 h-5 rounded border-gray-300 dark:border-gray-600 dark:bg-gray-800 text-brand-main focus:ring-brand-light cursor-pointer transition-all"
        />
      </div>

      <div className="flex-1 min-w-0 mr-2">
        <p
          className={`text-sm font-medium truncate transition-all ${
            todo.completed
              ? "line-through text-text-muted"
              : "text-text-primary"
          }`}
        >
          {todo.title}
        </p>
      </div>

      {todo.completed && (
        <span className="shrink-0 mr-3 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-success bg-green-50 dark:bg-success/10 border border-green-200 dark:border-success/30 rounded-full">
          Ukończone
        </span>
      )}

      <button
        onClick={() => onDelete(todo.id)}
        /* DODANO: hover:dark:bg-error/10 */
        className="p-1.5 text-gray-400 hover:text-error hover:bg-red-50 hover:dark:bg-error/10 rounded-full transition-all active:scale-90"
        aria-label="Usuń zadanie"
      >
        <DeleteOutlineIcon fontSize="small" />
      </button>
    </li>
  );
};
