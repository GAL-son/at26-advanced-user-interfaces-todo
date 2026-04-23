import { z } from 'zod';

export const step1Schema = z.
    object({
        firstName: z.string().min(2, { message: 'First name must be at least 2 characters long' }),
        email: z.email({ message: 'Invalid email address' }),
        password: z.string().min(6, { message: 'Password must be at least 6 characters long' }),
        confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: 'Passwords do not match', path: ['confirmPassword'],
    });

export const step2Schema = z.object({
  categories: z.array(z.string()).min(1, 'Wybierz co najmniej jedną kategorię'),
  notifications: z.object({
    email: z.boolean(),
    push: z.boolean(),
  }),
  newsletter: z.boolean().optional(),
});

// schemas.ts
export const step3Schema = z.object({
  rodo: z.boolean().refine((val) => val === true, {
    message: "Musisz zaakceptować RODO",
  }),
});

export type Step1Data = z.infer<typeof step1Schema>;
export type Step2Data = z.infer<typeof step2Schema>;
export type Step3Data = z.infer<typeof step3Schema>;
export type FullFormData = Step1Data & Step2Data & Step3Data;
