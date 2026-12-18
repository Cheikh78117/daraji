import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const TYPES = ['document', 'image', 'video', 'texte'] as const;
export const NIVEAUX = ['Primaire', 'Collège', 'Lycée', 'Supérieur', 'Tous niveaux'] as const;

const ressources = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ressources' }),
  schema: z.object({
    titre: z.string(),
    description: z.string(),
    type: z.enum(TYPES),
    matiere: z.string(),
    niveau: z.enum(NIVEAUX),
    date: z.coerce.date(),
    auteur: z.string().optional(),
    // Fichier placé dans public/fichiers/ (PDF, image, vidéo .mp4…)
    fichier: z.string().optional(),
    // Lien YouTube ou Vimeo pour les vidéos hébergées ailleurs
    video: z.string().url().optional(),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { ressources };
