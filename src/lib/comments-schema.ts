import { z } from 'zod';
export const articleSlugSchema = z.string().min(1).max(150).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
export const commentSchema = z.object({ article_slug:articleSlugSchema, author_name:z.string().trim().min(1,'Nama wajib diisi.').max(80), body:z.string().trim().min(1,'Komentar wajib diisi.').max(2000) });
export const commentsPageSchema = z.object({slug:articleSlugSchema,page:z.number().int().min(0).max(10000).default(0)});