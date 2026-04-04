import React, { useState } from "react";

interface AddTodoFormProps {
  onAdd: (title: string) => void;
}

export function AddTodoForm({ onAdd }: AddTodoFormProps) {
  const [inputValue, setInputValue] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim().length > 0) {
      onAdd(inputValue.trim());
      setInputValue("");
    }
  };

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
