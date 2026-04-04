import React, {
  createContext,
  useContext,
  useReducer,
  useState,
  ReactNode,
} from "react";
import { Todo, TodoAction } from "../types/todo.types";
import { todoReducer } from "../reducers/todoReducer";

interface ThemeContextType {
  theme: "light" | "dark";
  setTheme: (t: "light" | "dark") => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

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

// --- USER CONTEXT ---
interface UserContextType {
  userAvatar: string;
  setUserAvatar: (url: string) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [todos, dispatch] = useReducer(todoReducer, initialTodos);
  const [userAvatar, setUserAvatar] = useState<string>(
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
  );
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <UserContext.Provider value={{ userAvatar, setUserAvatar }}>
        <TodoContext.Provider value={{ todos, dispatch }}>
          {children}
        </TodoContext.Provider>
      </UserContext.Provider>
    </ThemeContext.Provider>
  );
};

export const useTodoContext = () => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error("useTodo musi być używany wewnątrz AppProvider");
  }
  return context;
};

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme musi być używany wewnątrz AppProvider");
  }
  return context;
}

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context)
    throw new Error("useUser musi być używany wewnątrz UserProvider");
  return context;
};
