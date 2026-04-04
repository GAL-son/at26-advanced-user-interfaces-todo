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
    <div className="mt-4 bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
      {/* divide-y automatycznie dodaje linie między elementami li */}
      <ul className="divide-y divide-gray-200 list-none p-0 m-0">
        {todos.map((todo, idx) => (
          <TodoItemTailwind
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
            isLast={idx === todos.length - 1}
          />
        ))}
      </ul>
    </div>
  );
};