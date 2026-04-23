import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { step3Schema, Step3Data, FullFormData } from "./schemas";

import { useUser } from "src/context/TodoContext"; 
import { useNavigate } from "react-router-dom";

export const Step3 = ({
  data,
  onBack,
  resetToStep1,
}: {
  data: FullFormData;
  onBack: () => void;
  resetToStep1: () => void;
}) => {
  const { setUserData } = useUser();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<Step3Data>({
    resolver: zodResolver(step3Schema),
    defaultValues: { rodo: false }, // Ważne: zaczynamy od false
  });

  const onSubmit = async (confirmData: Step3Data) => {
    const finalData = { ...data, ...confirmData };

    try {
      console.log("Łączenie z serwerem...");
      await new Promise((resolve) => setTimeout(resolve, 1500)); 

      if (finalData.email === "admin@test.pl") {
        setError("root.serverError", {
          message: "Istnieje już konto z tym adresem e-mail",
        });

        setTimeout(() => resetToStep1(), 2000);
        return;
      }

      console.log("Sukces! Zapisuję dane użytkownika:", finalData);
      setUserData(finalData);

      navigate("/");
    } catch (e) {
      setError("root.serverError", {
        message: "Błąd serwera, spróbuj ponownie",
      });
    }
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="p-4 bg-bg-default rounded-(--radius-mui-card) border border-gray-200 dark:border-gray-800 space-y-2">
        <h3 className="font-bold text-brand-dark dark:text-brand-light">
          Podsumowanie:
        </h3>
        <p className="text-fluid-small">
          <strong>Email:</strong> {data.email}
        </p>
        <p className="text-fluid-small">
          <strong>Kategorie:</strong> {data.categories?.join(", ")}
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-start gap-3">
          <input
            type="checkbox"
            id="rodo"
            {...register("rodo")}
            className={`mt-1 w-5 h-5 accent-brand-main ${errors.rodo ? "outline outline-error" : ""}`}
            aria-required="true"
            aria-invalid={!!errors.rodo}
          />
          <label htmlFor="rodo" className="text-fluid-small leading-tight">
            Akceptuję regulamin oraz przetwarzanie moich danych osobowych
            zgodnie z RODO. *
          </label>
        </div>
        {errors.rodo && (
          <span
            role="alert"
            className="text-error text-xs font-bold italic ml-8"
          >
            {errors.rodo.message}
          </span>
        )}
      </div>

      {errors.root?.serverError && (
        <div className="p-3 bg-red-50 border border-error text-error rounded text-xs font-bold">
          {errors.root.serverError.message}
        </div>
      )}

      <div className="flex gap-4 pt-4">
        <button
          type="button"
          onClick={onBack}
          className="flex-1 border-2 border-brand-main text-brand-main font-bold p-3 rounded-(--radius-mui-btn)"
        >
          Wstecz
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex-1 bg-brand-main text-white font-bold p-3 rounded-(--radius-mui-btn) hover:bg-brand-dark disabled:opacity-50 transition-all"
        >
          {isSubmitting ? "Wysyłanie..." : "Zarejestruj się"}
        </button>
      </div>
    </form>
  );
};
