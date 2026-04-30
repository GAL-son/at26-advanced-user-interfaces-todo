// src/pages/RegisterPage.tsx
import React from 'react';
import MultiStepForm from "src/components/register/MutliStepForm";

export const RegisterPage: React.FC = () => {
  return (
    <main className="min-h-screen flex items-center justify-center bg-bg-default p-4">
      <article className="w-full max-w-2xl">
        <header className="text-center mb-8">
          <h1 className="text-fluid-h1 font-black text-brand-main">
            Dołącz do nas
          </h1>
          <p className="text-text-muted mt-2">
            Załóż konto w kilku prostych krokach
          </p>
        </header>
        
        <MultiStepForm />
      </article>
    </main>
  );
};