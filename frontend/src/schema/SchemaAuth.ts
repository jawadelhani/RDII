import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email({ message: "Email invalide" }),
  password: z.string().nonempty({ message: "Mot de passe requis" }),
});


export const registerSchema = z.object({
  email: z.string().email({ message: "Email invalide" }),
  password: z.string().min(6, { message: "Mot de passe trop court" }),
  confirm: z.string().min(6, { message: "Confirmation requise" }),
}).refine((data) => data.password === data.confirm, {
  path: ['confirm'],
  message: "Les mots de passe ne correspondent pas",
});
