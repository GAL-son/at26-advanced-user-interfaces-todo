import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { step1Schema, Step1Data } from "./schemas";

interface Step1Props {
  onComplete: (data: Step1Data) => void;
  defaultValues?: Step1Data;
}

export const Step1: React.FC<Step1Props> = ({ onComplete, defaultValues }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Step1Data>({
    resolver: zodResolver(step1Schema),
    mode: "onBlur",
    defaultValues,
  });

  return (
    <form onSubmit={handleSubmit(onComplete)} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label
          htmlFor="firstName"
          className="text-fluid-small font-bold text-text-primary"
        >
          Imię *
        </label>
        <input
          id="firstName"
          {...register("firstName")}
          aria-invalid={!!errors.firstName}
          aria-describedby={errors.firstName ? "fn-error" : undefined}
          className="p-2 bg-bg-default border border-gray-200 dark:border-gray-700 rounded-(--radius-mui-btn) focus:ring-2 focus:ring-brand-main/20 outline-none"
        />
        {errors.firstName && (
          <span
            id="fn-err"
            role="alert"
            className="text-error text-xs font-medium"
          >
            {errors.firstName.message}
          </span>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <label
          htmlFor="email"
          className="text-fluid-small font-bold text-text-primary"
        >
          Adres E-mail *
        </label>
        <input
          id="email"
          type="email"
          {...register("email")}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-err" : undefined}
          placeholder="twoj@email.pl"
          className="p-2 bg-bg-default border border-gray-200 dark:border-gray-700 rounded-(--radius-mui-btn) focus:ring-2 focus:ring-brand-main/20 outline-none"
        />
        {errors.email && (
          <span
            id="email-err"
            role="alert"
            className="text-error text-xs font-medium"
          >
            {errors.email.message}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="password">Hasło *</label>
        <input
          id="password"
          type="password"
          {...register("password")}
          aria-invalid={!!errors.password}
          aria-describedby={errors.password ? "pwd-error" : undefined}
          className="p-2 bg-bg-default border border-gray-200 dark:border-gray-700 rounded-(--radius-mui-btn) focus:ring-2 focus:ring-brand-main/20 outline-none"
        />
        {errors.password && (
          <span role="alert" className="text-error text-xs font-medium">
            {errors.password.message}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="confirmPassword">Powtórz hasło *</label>
        <input
          id="confirmPassword"
          type="password"
          {...register("confirmPassword")}
          aria-invalid={!!errors.confirmPassword}
          aria-describedby={errors.confirmPassword ? "cpwd-error" : undefined}
          className="p-2 bg-bg-default border border-gray-200 dark:border-gray-700 rounded-(--radius-mui-btn) focus:ring-2 focus:ring-brand-main/20 outline-none"
        />
        {errors.confirmPassword && (
          <span role="alert" className="text-error text-xs font-medium">
            {errors.confirmPassword.message}
          </span>
        )}
      </div>

      <button
        type="submit"
        className="mt-6 bg-brand-main text-white font-bold py-3 rounded-(--radius-mui-btn) hover:bg-brand-dark shadow-md transition-all active:scale-[0.98]"
      >
        Przejdź do preferencji
      </button>
    </form>
  );
};
