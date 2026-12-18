import { z } from 'zod';

/* =====================================================
   CHAMPS INDIVIDUELS
===================================================== */

export const pseudonymeSchema = z.string().trim().min(3).max(30);
export const nomSchema = z.string().trim().min(1);
export const prenomSchema = z.string().trim().min(1);
export const dateNaissanceSchema = z.string().min(1);

export const emailSchema = z
  .string()
  .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);

export const confirmationEmailSchema = z.string().min(1);

export const motDePasseSchema = z
  .string()
  .min(8)
  .regex(/[A-Z]/)
  .regex(/[a-z]/)
  .regex(/[^a-zA-Z0-9]/);

export const confirmationMotDePasseSchema = z.string().min(1);

/* =====================================================
   COMPARAISON DES CONFIRMATIONS
===================================================== */

export const correspondanceEmailSchema = z
  .object({
    email: emailSchema,
    confirmationEmail: confirmationEmailSchema,
  })
  .refine(
    (donnees) =>
      donnees.email.trim().toLowerCase() ===
      donnees.confirmationEmail.trim().toLowerCase(),
    {
      path: ['confirmationEmail'],
    }
  );

export const correspondanceMotDePasseSchema = z
  .object({
    motDePasse: motDePasseSchema,
    confirmationMotDePasse: confirmationMotDePasseSchema,
  })
  .refine(
    (donnees) =>
      donnees.motDePasse === donnees.confirmationMotDePasse,
    {
      path: ['confirmationMotDePasse'],
    }
  );

/* =====================================================
   SCHÉMA COMPLET D'INSCRIPTION
===================================================== */

export const inscriptionSchema = z
  .object({
    pseudonyme: pseudonymeSchema,
    nom: nomSchema,
    prenom: prenomSchema,
    dateNaissance: dateNaissanceSchema,
    email: emailSchema,
    confirmationEmail: confirmationEmailSchema,
    motDePasse: motDePasseSchema,
    confirmationMotDePasse: confirmationMotDePasseSchema,
  })
  .refine(
    (donnees) =>
      donnees.email.trim().toLowerCase() ===
      donnees.confirmationEmail.trim().toLowerCase(),
    {
      path: ['confirmationEmail'],
    }
  )
  .refine(
    (donnees) =>
      donnees.motDePasse === donnees.confirmationMotDePasse,
    {
      path: ['confirmationMotDePasse'],
    }
  );

/* =====================================================
   SCHÉMA DE CONNEXION
===================================================== */

export const connexionSchema = z.object({
  email: emailSchema,
  motDePasse: z.string().min(1),
});

/* =====================================================
   SCHÉMA DE RÉCUPÉRATION DU MOT DE PASSE
===================================================== */

export const recuperationMotDePasseSchema = z.object({
  email: emailSchema,
});