import {
  useForm,
  useFieldArray,
  Controller,
  FieldErrors,
} from "react-hook-form";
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
      // Inicjalizujemy wszystko jawnie na starcie
      categories: defaultValues?.categories || [""],
      notifications: {
        email: defaultValues?.notifications?.email || false, // Inicjacja na false
        push: defaultValues?.notifications?.push || false, // To naprawi błąd Zoda!
      },
      newsletter: defaultValues?.newsletter || false,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "categories" as never, // Obejście błędu TS, o którym pisałeś wcześniej
  });

  // Funkcja diagnostyczna - jeśli formularz nie przechodzi, zobaczysz błędy w konsoli
  const onError = (errors: FieldErrors<Step2Data>) => {
    console.log("Błędy walidacji w kroku 2:", errors);
  };

  return (
    <form
      onSubmit={handleSubmit(onComplete, onError)}
      className="flex flex-col gap-6"
    >
      <section>
        <label className="text-fluid-small font-bold text-brand-dark uppercase block mb-3">
          Kategorie zainteresowań (min. 1) *
        </label>

        <div className="space-y-3">
          {fields.map((field, index) => (
            <div key={field.id} className="flex flex-col gap-1">
              <div className="flex gap-2">
                <input
                  // Kluczowe: register musi mieć poprawny format ścieżki
                  {...register(`categories.${index}` as const)}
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
                    className="text-error px-2 font-bold"
                  >
                    Usuń
                  </button>
                )}
              </div>
              {/* Wyświetlanie błędu dla konkretnego pola w tablicy */}
              {errors.categories?.[index] && (
                <span className="text-error text-[10px]">
                  {errors.categories[index]?.message}
                </span>
              )}
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => append("")}
          className="mt-3 text-brand-main text-sm font-bold"
        >
          + Dodaj kolejną kategorię
        </button>

        {/* Ogólny błąd tablicy (np. mniej niż 1 element) */}
        {errors.categories && !Array.isArray(errors.categories) && (
          <p className="text-error text-xs mt-2">{errors.categories.message}</p>
        )}
      </section>

      {/* Controller dla powiadomień */}
      <section className="space-y-4 p-4 bg-bg-default rounded-lg border border-gray-100">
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
                aria-label="Powiadomienia e-mail"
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
          className="flex-1 bg-brand-main text-white p-3 rounded font-bold hover:bg-brand-dark"
        >
          Dalej
        </button>
      </div>
    </form>
  );
};
