import React, { useState } from "react";

interface AddTodoFormProps {
  onAdd: (title: string) => void;
}

export function AddTodoForm({ onAdd }: AddTodoFormProps) {
  // TODO (1): zadeklaruj stan inputValue za pomocą useState<string>
  const [inputValue, setInputValue] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // TODO (2): sprawdź, czy inputValue.trim() nie jest pusty
    if (inputValue.trim().length > 0) {
      // jeśli tak: wywołaj onAdd(inputValue.trim())
      onAdd(inputValue.trim());

      // i zresetuj inputValue do pustego stringa
      setInputValue("");
    }
  };

  // Proste style inline dla zachowania estetyki bez CSS
  const formStyle: React.CSSProperties = {
    display: "flex",
    gap: "8px",
    marginBottom: "20px",
  };

  const inputStyle: React.CSSProperties = {
    flex: 1,
    padding: "8px",
    borderRadius: "4px",
    border: "1px solid #ccc",
  };

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <input
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Co masz do zrobienia?"
        style={inputStyle}
      />
      <button type="submit" style={{ padding: "8px 16px", cursor: "pointer" }}>
        Dodaj
      </button>
    </form>
  );
}
