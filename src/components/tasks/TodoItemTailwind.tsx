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
      /* Zmieniamy md:flex-row na @md:flex-row. 
         Jeśli karta ma mniej niż ~448px (standardowe @md), będzie pionowo. */
      className={`flex flex-col @md:flex-row @md:items-center p-4 transition-colors duration-200 gap-3 h-full ${
        todo.completed ? "bg-bg-default/50" : "bg-bg-paper"
      }`}
    >
      {/* GÓRNA SEKCJA: Dodajemy overflow-hidden, aby flex-1 poprawnie liczył miejsce */}
      <div className="flex items-start flex-1 min-w-0 overflow-hidden">
        <div className="flex items-center h-5 mt-0.5 mr-3 shrink-0">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => onToggle(todo.id)}
            className="w-5 h-5 rounded border-gray-300 dark:border-gray-600 dark:bg-gray-800 text-brand-main focus:ring-brand-light cursor-pointer transition-all"
          />
        </div>
        
        {/* break-words zamieniamy na overflow-wrap lub dodajemy break-all dla ekstremalnych przypadków */}
        <p className={`text-fluid-body font-medium leading-relaxed break-words overflow-hidden ${
          todo.completed ? "line-through text-text-muted" : "text-text-primary"
        }`}>
          {todo.title}
        </p>
      </div>

      {/* DOLNA SEKCJA: Wymuszamy shrink-0, żeby ta sekcja nigdy nie zabierała miejsca tekstowi */}
      <div className="flex items-center justify-between @md:justify-end gap-3 pt-2 @md:pt-0 border-t @md:border-t-0 border-gray-100 dark:border-gray-800 shrink-0">
        {todo.completed && (
          <span className="px-2 py-0.5 text-[40px] text-fluid-small font-bold uppercase tracking-wider text-success bg-green-50 dark:bg-success/10 border border-green-200 dark:border-success/30 rounded-full">
            Ukończone
          </span>
        )}

        <button
          onClick={() => onDelete(todo.id)}
          /* Ukrywamy napis "Usuń" tylko gdy kontener jest szeroki (@md) */
          className="p-2 text-fluid-small text-gray-400 hover:text-error hover:bg-red-50 hover:dark:bg-error/10 rounded-lg transition-all bg-gray-50 dark:bg-gray-800 @md:bg-transparent"
        >
          <div className="flex items-center gap-1">
            <DeleteOutlineIcon fontSize="small" />
            <span className="font-medium @md:hidden">Usuń</span>
          </div>
        </button>
      </div>
    </div>
  );
};