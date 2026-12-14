import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';

const projectLocaleSchema = z.object({
  title: z.string().min(3),
  meta: z.string().min(3),
  summary: z.string().min(10),
});

const projectSchema = z.object({
  slug: z.string().min(2),
  featured: z.boolean().default(false),
  year: z.string().min(4),
  labContext: z.boolean().default(true),
  tags: z.array(z.string()).min(1),
  fr: projectLocaleSchema,
  en: projectLocaleSchema,
});

const skillGroupSchema = z.object({
  id: z.string().min(2),
  fr: z.object({ category: z.string().min(2), items: z.array(z.string()).min(1) }),
  en: z.object({ category: z.string().min(2), items: z.array(z.string()).min(1) }),
});

const testimonialSchema = z.object({
  id: z.string().min(2),
  author: z.string().min(2),
  role: z.string().min(2),
  fr: z.object({ quote: z.string().min(10) }),
  en: z.object({ quote: z.string().min(10) }),
});

export type Project = z.infer<typeof projectSchema>;
export type SkillGroup = z.infer<typeof skillGroupSchema>;
export type Testimonial = z.infer<typeof testimonialSchema>;

const contentDir = path.join(process.cwd(), 'content');

export function getProjects(): Project[] {
  const projectsDir = path.join(contentDir, 'projects');
  if (!fs.existsSync(projectsDir)) return [];

  const files = fs.readdirSync(projectsDir).filter((f) => f.endsWith('.json'));
  return files.map((file) => {
    const raw = JSON.parse(fs.readFileSync(path.join(projectsDir, file), 'utf-8'));
    return projectSchema.parse(raw);
  });
}

export function getSkills(): SkillGroup[] {
  const skillsPath = path.join(contentDir, 'skills.json');
  if (!fs.existsSync(skillsPath)) return [];

  const raw = JSON.parse(fs.readFileSync(skillsPath, 'utf-8'));
  return z.array(skillGroupSchema).parse(raw);
}

export function getTestimonials(): Testimonial[] {
  const testimonialsPath = path.join(contentDir, 'testimonials.json');
  if (!fs.existsSync(testimonialsPath)) return [];

  const raw = JSON.parse(fs.readFileSync(testimonialsPath, 'utf-8'));
  return z.array(testimonialSchema).parse(raw);
}
