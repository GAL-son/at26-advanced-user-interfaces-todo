import React from "react";
import { TodoItemTailwind } from "./TodoItemTailwind";
import { Todo } from "src/types/todo.types";

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TodoListTailwind: React.FC<TodoListProps> = ({
  todos,
  onToggle,
  onDelete,
}) => {
  if (todos.length === 0) {
    return (
      <p className="mt-8 text-center text-gray-500 italic">
        Twoja lista zadań jest pusta. Odpocznij! ☕
      </p>
    );
  }

  return (
    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {todos.map((todo, idx) => (
        /* Opakowujemy każdy element w kontener, który ma styl "karty".
           Dzięki temu unikamy problemów z 'divide-y' przy zmianie kolumn.
        */
        <div
          key={todo.id}
          className="@container bg-bg-paper border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden shadow-sm transition-all hover:shadow-md"
        >
          <TodoItemTailwind
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
            isLast={idx === todos.length - 1}
          />
        </div>
      ))}
    </div>
  );
};
