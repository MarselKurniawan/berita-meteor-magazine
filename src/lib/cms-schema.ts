import { z } from 'zod';
import { adSchema, adPlacements } from './ad-config';
import { richDocumentSchema } from './rich-text';
import { partnerPhoneSchema,DEFAULT_PARTNER_PHONE } from './partner';
import { assetUrl } from './media-url';
export const mediaUrl = z.string().refine(v => !v || v.startsWith('media:') || v.startsWith('/__l5e/') || v.startsWith('__l5e/') || /^https:\/\//.test(v), 'Gunakan URL HTTPS atau unggah media.').transform(assetUrl);
export const linkUrl = z.string().refine(v => /^https:\/\//.test(v) || /^mailto:[^\s]+$/.test(v), 'Gunakan tautan HTTPS atau email.');
export const articleStatus = z.enum(['draft','pending','rejected','published']);
export type ArticleStatus = z.infer<typeof articleStatus>;
export const statusLabel: Record<ArticleStatus,string> = { draft:'Draf', pending:'Menunggu persetujuan', rejected:'Perlu revisi', published:'Terbit' };
export type EditorRole = 'admin'|'writer';
/** Writers may only keep drafts or submit for review; publishing and rejecting are admin decisions. */
export function canSetStatus(role: EditorRole, status: ArticleStatus) { return role === 'admin' || status === 'draft' || status === 'pending'; }
/** Writers can change their own articles until an admin publishes them. */
export function canWriterEdit(status: ArticleStatus) { return status !== 'published'; }
export const articleSchema = z.object({ slug: z.string().min(1).max(150).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/), title: z.string().min(1).max(250), excerpt: z.string().max(500), category: z.string().min(1), author: z.string().min(1), image: mediaUrl, cover_video: mediaUrl.default(''), body: z.array(z.string()).min(1), body_rich:richDocumentSchema.nullable().default(null), published_at: z.string().datetime({offset:true}), status: articleStatus, seo_title: z.string().max(150), seo_description: z.string().max(300), read_min: z.number().int().positive(), review_note: z.string().max(1000).default('') });
export const shortSchema = z.object({ id: z.string().min(1), src: mediaUrl.refine(v => !!v, 'Video wajib diisi.'), poster: mediaUrl, caption: z.string().min(1).max(500), author: z.string().min(1), status: z.enum(['draft','published']) });
export const settingsSchema = z.object({ siteName: z.string().min(1), seoTitle: z.string().min(1).max(150), seoDescription: z.string().min(1).max(300), contactEmail: z.email(), partnerWhatsApp:partnerPhoneSchema.default(DEFAULT_PARTNER_PHONE), socials: z.array(z.object({ name: z.string().min(1), href: linkUrl, enabled: z.boolean() })).max(20), ads: z.object({ enabled: z.boolean(), brand: z.string().min(1), headline: z.string().min(1), description: z.string(), cta: z.string().min(1), href: linkUrl, image: mediaUrl }), adCampaigns: z.array(adSchema).max(100).default([]) });
export function parseSettings(input: unknown) {
 const settings = settingsSchema.parse(input);
 const raw = z.object({ adCampaigns: z.unknown().optional() }).parse(input);
 if (raw.adCampaigns === undefined) settings.adCampaigns = adPlacements.map(p => adSchema.parse({ ...settings.ads, id: `initial-${p.id}`, placement: p.id, template: 'editorial', fit: 'cover',usePartnerContact:settings.ads.cta.toLowerCase()==='jadi partner' }));
 return settings;
}
export type SiteSettings = z.infer<typeof settingsSchema>;
export type EditorialArticle = z.infer<typeof articleSchema>;
export type EditorialShort = z.infer<typeof shortSchema>;
export function assertAdmin(isAdmin: boolean) { if (!isAdmin) throw new Error('Akses hanya untuk admin.'); }
