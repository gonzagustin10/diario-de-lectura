import { z } from "zod";

export const emailSchema = z
  .string()
  .trim()
  .min(1, "Escribí tu email.")
  .pipe(z.email("Ese email no parece válido."));

export const passwordSchema = z
  .string()
  .min(8, "La contraseña tiene que tener al menos 8 caracteres.")
  .max(72, "La contraseña es demasiado larga (máximo 72 caracteres).");

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Escribí tu contraseña."),
});

export const signUpSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});

export const magicLinkSchema = z.object({ email: emailSchema });

export type AuthState = {
  error?: string;
  message?: string;
  email?: string;
};
