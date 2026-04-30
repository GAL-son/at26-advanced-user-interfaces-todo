import { useEffect, useRef } from "react";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { step2Schema, Step2Data } from "./schemas";

export const Step2 = ({
  onComplete,
  onBack,
  defaultValues,
}: {
  onComplete: (d: Step2Data) => void;
  onBack: () => void;
  defaultValues?: Step2Data;
}) => {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<Step2Data>({
    resolver: zodResolver(step2Schema),
    defaultValues: {
      categories: defaultValues?.categories || [""],
      notifications: {
        email: defaultValues?.notifications?.email || false,
        push: defaultValues?.notifications?.push || false,
      },
      newsletter: defaultValues?.newsletter || false,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "categories" as never,
  });

  const listAnnouncer = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (listAnnouncer.current) {
      listAnnouncer.current.textContent = `Lista kategorii zawiera ${fields.length} elementów`;
    }
  }, [fields.length]);

  const handleAddCategory = () => {
    append(""); // Dodajemy nową kategorię

    // 2. setTimeout z opóźnieniem 0 "czeka" na zakończenie cyklu renderowania Reacta
    setTimeout(() => {
      // 3. Znajdujemy wszystkie inputy kategorii
      const inputs = document.querySelectorAll('input[name^="categories"]');
      // 4. Pobieramy ostatni z nich (ten nowo dodany)
      const lastInput = inputs[inputs.length - 1] as HTMLInputElement;

      // 5. Ustawiamy fokus
      if (lastInput) {
        lastInput.focus();
      }
    }, 0);
  };

  return (
    <form
      onSubmit={handleSubmit(onComplete)}
      className="flex flex-col gap-6"
      noValidate
    >
      <div className="sr-only" aria-live="polite" ref={listAnnouncer} />

      <fieldset className="border-0 p-0 m-0">
        <legend className="text-fluid-small font-bold text-brand-dark uppercase block mb-3">
          Kategorie zainteresowań (min. 1) *
        </legend>

        <div className="space-y-3">
          {fields.map((field, index) => (
            <div key={field.id} className="flex flex-col gap-1">
              <div className="flex gap-2">
                <input
                  {...register(`categories.${index}` as const)}
                  aria-label={`Kategoria numer ${index + 1}`}
                  aria-invalid={!!errors.categories?.[index]}
                  aria-describedby={
                    errors.categories?.[index] ? `cat-err-${index}` : undefined
                  }
                  className={`flex-1 p-2 bg-bg-default border rounded-(--radius-mui-btn) ${
                    errors.categories?.[index]
                      ? "border-error"
                      : "border-gray-200"
                  }`}
                  placeholder="Wpisz kategorię"
                />
                {fields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    aria-label={`Usuń kategorię numer ${index + 1}`}
                    className="text-error px-2 font-bold"
                  >
                    Usuń
                  </button>
                )}
              </div>
              {errors.categories?.[index] && (
                <span
                  id={`cat-err-${index}`}
                  role="alert"
                  className="text-error text-[10px]"
                >
                  {errors.categories[index]?.message}
                </span>
              )}
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={handleAddCategory}
          className="mt-3 text-brand-main text-sm font-bold"
        >
          + Dodaj kolejną kategorię
        </button>
      </fieldset>

      <section
        aria-labelledby="notif-title"
        className="space-y-4 p-4 bg-bg-default rounded-lg border border-gray-100"
      >
        <h3 id="notif-title" className="text-sm font-bold">
          Powiadomienia
        </h3>
        <div className="flex items-center gap-3">
          <Controller
            name="notifications.email"
            control={control}
            render={({ field }) => (
              <input
                type="checkbox"
                id="notif-email"
                checked={field.value}
                onChange={field.onChange}
                className="w-5 h-5 accent-brand-main"
              />
            )}
          />
          <label htmlFor="notif-email" className="text-fluid-body">
            Powiadomienia e-mail
          </label>
        </div>
      </section>

      <div className="flex gap-4 pt-4">
        <button
          type="button"
          onClick={onBack}
          className="flex-1 border-2 border-brand-main p-3 rounded font-bold"
        >
          Wstecz
        </button>
        <button
          type="submit"
          className="flex-1 bg-brand-main text-white p-3 rounded font-bold"
        >
          Dalej
        </button>
      </div>
    </form>
  );
};
