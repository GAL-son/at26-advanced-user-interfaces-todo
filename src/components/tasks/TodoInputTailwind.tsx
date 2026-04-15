import React, { useState } from "react";

interface TodoInputProps {
  onAdd: (title: string) => void;
}

export const TodoInputTailwind: React.FC<TodoInputProps> = ({ onAdd }) => {
  const [title, setTitle] = useState("");

  const handleSubmit = () => {
    if (!title.trim()) return;
    onAdd(title.trim());
    setTitle("");
  };

  return (
    <div className="mb-6 lg:max-w-2xl mx-auto text-left">
      <h2 className="text-lg font-semibold text-text-primary mb-2 transition-colors">
        Dodaj nowe zadanie
      </h2>

      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Co masz dziś do zrobienia?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-brand-main outline-none text-text-primary bg-bg-paper transition-colors placeholder:text-gray-400"
        />

        <button
          onClick={handleSubmit}
          disabled={!title.trim()}
          className="px-6 py-2 bg-brand-main text-white rounded-lg hover:bg-brand-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Dodaj
        </button>
      </div>
    </div>
  );
};
