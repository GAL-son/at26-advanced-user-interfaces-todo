import React, {
  createContext,
  useContext,
  useReducer,
  useState,
  ReactNode,
} from "react";
import { Todo, TodoAction } from "../types/todo.types";
import { todoReducer } from "../reducers/todoReducer";

// --- SEKCJA: THEME CONTEXT ---

interface ThemeContextType {
  theme: "light" | "dark";
  setTheme: (t: "light" | "dark") => void;
}

// TODO (5a): utwórz ThemeContext za pomocą createContext
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// --- SEKCJA: TODO CONTEXT ---

interface TodoContextType {
  todos: Todo[];
  dispatch: React.Dispatch<TodoAction>;
}

const TodoContext = createContext<TodoContextType | undefined>(undefined);

const initialTodos: Todo[] = [
  {
    id: "1",
    title: "Nauczyć się React Context",
    completed: true,
    createdAt: new Date("2026-03-20T09:00:00.000Z"),
  },
  {
    id: "2",
    title: "Zaimplementować TodoItem",
    completed: true,
    createdAt: new Date("2026-03-20T10:15:00.000Z"),
  },
  {
    id: "3",
    title: "Dodać obsługę daty utworzenia",
    completed: false,
    createdAt: new Date(),
  },
];

// --- SEKCJA: COMBINED PROVIDER ---

export const AppProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  // Stan dla motywu (Theme)
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // Stan dla zadań (Todos)
  const [todos, dispatch] = useReducer(todoReducer, initialTodos);

  // TODO (5b): opakuj children w ThemeContext.Provider przekazując { theme, setTheme }
  // Zagnieżdżamy providery, aby oba stany były dostępne w aplikacji
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <TodoContext.Provider value={{ todos, dispatch }}>
        {children}
      </TodoContext.Provider>
    </ThemeContext.Provider>
  );
};

// --- SEKCJA: CUSTOM HOOKS ---

// Custom hook dla zadań
export const useTodoContext = () => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error("useTodo musi być używany wewnątrz AppProvider");
  }
  return context;
};

// TODO (5c): zwróć wynik useContext(ThemeContext)
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme musi być używany wewnątrz AppProvider");
  }
  return context;
}
