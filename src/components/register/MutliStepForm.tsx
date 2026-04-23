import React, { useState, useRef, useEffect } from 'react';
import { Step1 } from './Step1';
import { Step2 } from './Step2';
import { Step3 } from './Step3';
import { Step1Data, Step2Data, FullFormData } from './schemas';

export default function MultiStepForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<Partial<FullFormData>>({});
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    // Focus management - wymóg dostępności
    headingRef.current?.focus();
  }, [currentStep]);

  const handleStep1Complete = (data: Step1Data) => {
    setFormData(prev => ({ ...prev, ...data }));
    setCurrentStep(2);
  };

  const handleStep2Complete = (data: Step2Data) => {
    setFormData(prev => ({ ...prev, ...data }));
    setCurrentStep(3);
  };

  const goBack = () => setCurrentStep(prev => prev - 1);

  return (
    <div className="max-w-2xl mx-auto p-6 bg-bg-paper rounded-(--radius-mui-card) shadow-xl border border-gray-100 dark:border-gray-800">
      <nav aria-label="Postęp rejestracji" className="mb-8">
        <ol className="flex items-center w-full text-fluid-small font-bold uppercase tracking-tighter">
          {[1, 2, 3].map((step) => (
            <li key={step} className={`flex-1 border-b-4 pb-2 ${currentStep === step ? 'border-brand-main text-brand-main' : 'border-gray-200 text-text-muted'}`}
                aria-current={currentStep === step ? 'step' : undefined}>
              Krok {step}
            </li>
          ))}
        </ol>
      </nav>

      <h2 tabIndex={-1} ref={headingRef} className="text-fluid-h2 font-extrabold mb-6 outline-none">
        {currentStep === 1 && "Dane osobowe"}
        {currentStep === 2 && "Preferencje"}
        {currentStep === 3 && "Podsumowanie"}
      </h2>

      {currentStep === 1 && <Step1 onComplete={handleStep1Complete} defaultValues={formData as Step1Data} />}
      {currentStep === 2 && <Step2 onComplete={handleStep2Complete} onBack={goBack} defaultValues={formData as Step2Data} />}
      {currentStep === 3 && <Step3 data={formData as FullFormData} onBack={goBack} resetToStep1={() => setCurrentStep(1)} />}
    </div>
  );
}