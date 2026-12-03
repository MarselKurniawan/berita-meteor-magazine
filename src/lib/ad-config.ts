import { z } from 'zod';

export const adPlacements = [
  { id: 'home-top', name: 'Beranda · banner atas', size: 'leaderboard' },
  { id: 'home-feed', name: 'Beranda · sela berita', size: 'leaderboard' },
  { id: 'home-side', name: 'Beranda · samping', size: 'rectangle' },
  { id: 'home-tall', name: 'Beranda · vertikal', size: 'skyscraper' },
  { id: 'article-top', name: 'Artikel · banner atas', size: 'leaderboard' },
  { id: 'article-body', name: 'Artikel · dalam bacaan', size: 'rectangle' },
  { id: 'article-side', name: 'Artikel · samping', size: 'rectangle' },
  { id: 'article-tall', name: 'Artikel · vertikal', size: 'skyscraper' },
  { id: 'category-top', name: 'Rubrik · banner atas', size: 'leaderboard' },
] as const;
export type AdPlacement = typeof adPlacements[number]['id'];
export const adImage = z.string().refine(v => !v || v.startsWith('media:') || v.startsWith('/__l5e/') || /^https:\/\//.test(v), 'Gunakan URL HTTPS atau unggah media.');
export const adSchema = z.object({
  id: z.string().min(1), placement: z.enum(adPlacements.map(p => p.id)),
  enabled: z.boolean(), brand: z.string().min(1), headline: z.string(),
  description: z.string(), cta: z.string(),
  href: z.string().refine(v => /^https:\/\//.test(v) || /^mailto:[^\s]+$/.test(v), 'Gunakan tautan HTTPS atau email.'),
  image: adImage, template: z.enum(['image', 'editorial', 'spotlight', 'minimal']),
  fit: z.enum(['cover', 'contain']).default('cover'),
  usePartnerContact:z.boolean().default(false),
});
export type AdCampaign = z.infer<typeof adSchema>;
export function applyAdToAll(ads: AdCampaign[], source: AdCampaign): AdCampaign[] {
  return adPlacements.flatMap(p => {
    const existing = ads.filter(a => a.placement === p.id);
    return existing.length ? existing.map(a => ({ ...source, id: a.id, placement: p.id })) : [{ ...source, id: `${source.id}-${p.id}`, placement: p.id }];
  });
}
export function selectAds(ads: AdCampaign[], placement: AdPlacement) {
  return ads.filter(a => a.placement === placement && a.enabled);
}