import type { ImageMetadata } from "astro";

/**
 * Drop-in images — no code changes needed:
 *   src/assets/portrait.(jpg|png|webp)                 → photo in the About section
 *   src/assets/projects/<project-id>/cover.(png|jpg|webp) → screenshot in the project's browser frame
 * Astro optimizes them at build time (AVIF/WebP, responsive sizes).
 */
type ImageModule = { default: ImageMetadata };

const covers = import.meta.glob<ImageModule>("/src/assets/projects/*/cover.{png,jpg,jpeg,webp,avif}", { eager: true });
const portraits = import.meta.glob<ImageModule>("/src/assets/portrait.{png,jpg,jpeg,webp,avif}", { eager: true });

export const projectCover = (id: string): ImageMetadata | undefined =>
  Object.entries(covers).find(([path]) => path.split("/").at(-2) === id)?.[1].default;

export const portrait: ImageMetadata | undefined = Object.values(portraits)[0]?.default;
