import React, { useState } from "react";
import { useUser, useTheme } from "../context/TodoContext"; // Ścieżka do Twojego nowego Contextu

export const SettingsPage: React.FC = () => {
  const { userAvatar, setUserAvatar } = useUser();
  const { theme, setTheme } = useTheme();

  // Lokalny stan dla inputa, żeby nie zmieniać awatara przy każdym kliknięciu klawisza
  const [avatarInput, setAvatarInput] = useState(userAvatar);

  const handleSaveAvatar = () => {
    setUserAvatar(avatarInput);
    // Opcjonalnie: alert lub toast o sukcesie
  };

  return (
    <div className="max-w-3xl mx-auto py-10 px-6">
      <header className="mb-10">
        <h1 className="text-3xl font-extrabold text-text-primary tracking-tight">
          Ustawienia
        </h1>
        <p className="text-text-muted mt-2">
          Zarządzaj swoim profilem i wyglądem aplikacji.
        </p>
      </header>

      <div className="space-y-8">
        {/* SEKCJA: WYGLĄD */}
        <section className="bg-bg-paper rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
          <div className="p-6">
            <h2 className="text-lg font-semibold text-text-primary mb-1">Wygląd</h2>
            <p className="text-sm text-text-muted mb-6">Wybierz preferowany motyw kolorystyczny.</p>
            
            <div className="flex items-center justify-between p-4 bg-bg-default rounded-xl">
              <div className="flex flex-col">
                <span className="font-medium text-text-primary">Tryb ciemny</span>
                <span className="text-xs text-gray-400">Zredukuj zmęczenie oczu w nocy</span>
              </div>

              {/* CUSTOM TOGGLE (Tailwind) */}
              <button
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                className={`group relative inline-flex h-6 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-brand-main focus:ring-offset-2 ${
                  theme === "dark" ? "bg-brand-main" : "bg-gray-200"
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-bg-paper shadow ring-0 transition duration-200 ease-in-out ${
                    theme === "dark" ? "translate-x-6" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </div>
        </section>

        {/* SEKCJA: PROFIL */}
        <section className="bg-bg-paper rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
          <div className="p-6">
            <h2 className="text-lg font-semibold text-text-primary mb-1">Profil użytkownika</h2>
            <p className="text-sm text-text-muted mb-6">Zmień swoje zdjęcie profilowe za pomocą linku URL.</p>

            <div className="flex flex-col md:flex-row items-center gap-8">
              {/* Podgląd Awatara */}
              <div className="relative">
                <img
                  src={userAvatar}
                  alt="Profilowe"
                  className="w-24 h-24 rounded-full object-cover border-4 border-bg-paper shadow-lg ring-1 ring-gray-200"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://via.placeholder.com/150?text=Error";
                  }}
                />
                <div className="absolute -bottom-1 -right-1 bg-brand-main text-white p-1.5 rounded-full shadow-md">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
              </div>

              {/* Formularz */}
              <div className="flex-1 w-full space-y-4">
                <div className="space-y-2">
                  <label htmlFor="avatar-url" className="text-sm font-semibold text-text-primary">
                    URL zdjęcia profilowego
                  </label>
                  <input
                    id="avatar-url"
                    type="text"
                    value={avatarInput}
                    onChange={(e) => setAvatarInput(e.target.value)}
                    placeholder="https://example.com/photo.jpg"
                    className="w-full px-4 py-2.5 bg-bg-default border border-gray-300 rounded-xl focus:ring-2 focus:ring-brand-main focus:border-transparent outline-none transition-all text-sm"
                  />
                </div>
                <button
                  onClick={handleSaveAvatar}
                  className="w-full md:w-auto px-8 py-2.5 bg-brand-main hover:bg-brand-dark text-white font-bold rounded-xl transition-all shadow-md active:scale-95 text-sm"
                >
                  Zaktualizuj profil
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};