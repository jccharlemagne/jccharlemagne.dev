import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const experiences = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experiences' }),
  schema: z.object({
    company: z.string(),
    role: z.string(),
    start: z.coerce.date(),
    // Absent = poste actuel.
    end: z.coerce.date().optional(),
  }),
});

const projects = defineCollection({
  // .mdx pour les études de cas qui incluent un schéma (composant Diagram).
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    // Absent pour un projet perso.
    experience: reference('experiences').optional(),
    role: z.string(),
    // Texte libre, pour l'affichage uniquement (ex. « fin 2025 → nov. 2026 »).
    period: z.string(),
    // Texte libre décrivant la composition (ex. « 6 devs, 1 PM, 1 designer »).
    team: z.string(),
    stack: z.array(z.string()),
    // Croissant : 1 = la plus pertinente. Égalité départagée par `title`.
    order: z.number().int().positive(),
    updated: z.coerce.date().optional(),
    draft: z.boolean().default(false),
  }),
});

const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    // Champs propres au CV (pages/cv.md).
    location: z.string().optional(),
    // Compétences regroupées par thème (ex. « Architecture », « Cloud et DevOps »).
    skills: z
      .array(
        z.object({
          group: z.string(),
          items: z.array(z.string()),
          // Thème mis en avant (cœur de métier) : étiquettes en bleu plein.
          highlight: z.boolean().default(false),
        }),
      )
      .optional(),
    education: z
      .array(
        z.object({
          degree: z.string(),
          school: z.string(),
          // Texte libre, ex. « 2008 – 2010 ».
          period: z.string(),
        }),
      )
      .optional(),
    languages: z
      .array(z.object({ name: z.string(), level: z.string() }))
      .optional(),
  }),
});

export const collections = { experiences, projects, notes, pages };
