import { ArrowUpRight, MoveUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { AdCampaign } from '@/lib/ad-config';

export function AdCreative({ ad, size }: { ad: AdCampaign; size: 'leaderboard' | 'rectangle' | 'skyscraper' }) {
 const banner = size === 'leaderboard';
 const dimensions = banner ? 'min-h-36' : size === 'skyscraper' ? 'min-h-[460px]' : 'min-h-[260px]';
 if (ad.template === 'image') return <a href={ad.href} target="_blank" rel="noreferrer" aria-label={ad.brand} className={`relative block bg-muted ${banner ? 'aspect-[5/1]' : size === 'skyscraper' ? 'aspect-[3/5]' : 'aspect-[6/5]'}`}>
   {ad.image ? <img src={ad.image} alt={ad.brand} loading="lazy" className={`absolute inset-0 size-full ${ad.fit === 'contain' ? 'object-contain' : 'object-cover'}`} /> : <span className="absolute inset-0 grid place-items-center text-muted-foreground">{ad.brand}</span>}
 </a>;
 const spotlight = ad.template === 'spotlight';
 const minimal = ad.template === 'minimal';
 return <div className={`relative isolate flex overflow-hidden ${dimensions} ${minimal ? 'bg-secondary text-secondary-foreground' : spotlight ? 'bg-primary text-primary-foreground' : 'bg-campaign text-campaign-foreground'}`}>
   {ad.image && <img src={ad.image} alt="" loading="lazy" className={`absolute inset-0 -z-10 size-full object-cover ${minimal ? 'opacity-10' : 'opacity-25'}`} />}
   <div className={`flex w-full gap-5 p-6 ${banner ? 'flex-wrap items-center justify-between sm:px-8' : 'flex-col justify-between'}`}>
     <div className={banner ? 'max-w-xl' : 'min-w-0'}><p className="flex items-center gap-2 text-[11px] font-semibold uppercase"><span className="inline-block size-2 bg-current" />{ad.brand}</p><h3 className={`mt-3 font-bold leading-tight ${banner ? 'text-xl sm:text-3xl' : 'text-3xl'}`}>{ad.headline}</h3>{ad.description && <p className="mt-3 max-w-md text-sm opacity-80">{ad.description}</p>}</div>
     {ad.cta && <Button asChild variant="outline" className="w-fit shrink-0 border-current bg-transparent text-inherit hover:bg-background hover:text-foreground"><a href={ad.href} target="_blank" rel="noreferrer">{ad.cta}<ArrowUpRight /></a></Button>}
     {spotlight && !banner && <MoveUpRight className="size-16 opacity-25" aria-hidden />}
   </div>
 </div>;
}