import { z } from "zod";


export const loginSchema = z.object({
  email: z.string().email('invalidEmail'),
  password: z.string().min(6, "passwordTooShort"),
});

export const registerSchema = loginSchema.extend({
  name: z.string().min(1, "nameRequired"),
  surname: z.string().min(1, "surnameRequired"),
  confirmPassword: z.string().min(6, "passwordsDoNotMatch"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "passwordsDoNotMatch",
  path: ["confirmPassword"],
});

export const searchSchema = z.object({
  count: z.number().default(50),
  page: z.number().default(1),
  title: z.string().optional(),
  genre: z.string().optional(),
});

export type LoginUserData = z.infer<typeof loginSchema>;
export type RegisterUserData = z.infer<typeof registerSchema>;
export type SearchMovieData = z.infer<typeof searchSchema>;
