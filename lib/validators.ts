import { z } from 'zod';

export const runnerSchema = z.object({
  raceId: z.enum(['utg', 'speedgoat'], {
    required_error: 'Choisissez votre course',
    invalid_type_error: 'Choisissez votre course',
  }),
  first: z.string().trim().min(2, 'Prénom requis'),
  last: z.string().trim().min(2, 'Nom requis'),
  email: z.string().trim().email('Email invalide'),
  dob: z
    .string()
    .trim()
    .regex(/^\d{2}\s?\/\s?\d{2}\s?\/\s?\d{4}$/, 'Format JJ/MM/AAAA'),
  bib: z.string().trim().optional().or(z.literal('')),
});

export type RunnerData = z.infer<typeof runnerSchema>;

export const cardSchema = z.object({
  num: z
    .string()
    .trim()
    .regex(/^[\d\s]{16,23}$/, 'Numéro de carte invalide')
    .refine((v) => v.replace(/\s/g, '').length >= 13, 'Numéro de carte invalide'),
  exp: z
    .string()
    .trim()
    .regex(/^\d{2}\s?\/\s?\d{2}$/, 'Format MM/AA'),
  cvc: z.string().trim().regex(/^\d{3,4}$/, 'CVC invalide'),
  name: z.string().trim().min(2, 'Nom du titulaire requis'),
});

export type CardData = z.infer<typeof cardSchema>;
