import React, { useState, useMemo } from 'react';
import { useTodo, useTheme } from './context/TodoContext';
import { FilterType } from './types/todo.types';
import { AddTodoForm } from './components/AddTodoForm';
import { TodoList } from './components/TodoList';
import { FilterBar } from './components/FilterBar';

const App: React.FC = () => {
  // Pobieramy dane i dispatch z kontekstu Todo
  const { todos, dispatch } = useTodo();
  // Pobieramy motyw z kontekstu Theme
  const { theme, setTheme } = useTheme();

  // Lokalny stan dla filtru (można by go też przenieść do contextu, 
  // ale tutaj zostawiamy zgodnie ze schematem)
  const [filter, setFilter] = useState<FilterType>('all');

  // Funkcje obsługi (Handlery) - korzystają z dispatchera z contextu
  const handleAdd = (title: string) => {
    dispatch({ type: 'ADD', payload: title });
  };

  const handleToggle = (id: string) => {
    dispatch({ type: 'TOGGLE', payload: id });
  };

  const handleDelete = (id: string) => {
    dispatch({ type: 'DELETE', payload: id });
  };

  // TODO (3): Logika filtrowania zadań
  // Używamy useMemo dla wydajności - przeliczamy tylko gdy zmienią się todos lub filtr
  const filteredTodos = useMemo(() => {
    return todos.filter(todo => {
      if (filter === 'active') return !todo.completed;
      if (filter === 'completed') return todo.completed;
      return true; // 'all'
    });
  }, [todos, filter]);

  // Licznik aktywnych zadań
  const activeCount = todos.filter(t => !t.completed).length;

  // Proste style warunkowe oparte na motywie
  const appStyle: React.CSSProperties = {
    minHeight: '100vh',
    padding: '2rem',
    backgroundColor: theme === 'dark' ? '#1a1a1a' : '#f5f5f5',
    color: theme === 'dark' ? '#eee' : '#333',
    transition: 'all 0.3s ease'
  };

  return (
    <div style={appStyle}>
      <header style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
        <h1>Todo App Lab4</h1>
        
        <button 
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          style={{ marginBottom: '1rem', cursor: 'pointer' }}
        >
          Przełącz na tryb {theme === 'light' ? 'Ciemny' : 'Jasny'}
        </button>

        <AddTodoForm onAdd={handleAdd} />
        
        <FilterBar 
          currentFilter={filter} 
          onFilterChange={setFilter} 
          activeCount={activeCount} 
        />

        <TodoList 
          todos={filteredTodos} 
          onToggle={handleToggle} 
          onDelete={handleDelete} 
        />
      </header>
    </div>
  );
};

export default App;