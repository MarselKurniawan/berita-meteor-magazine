import { ArrowUpRight, MoveUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { AdCampaign } from '@/lib/ad-config';
import { assetUrl } from '@/lib/media-url';

export function AdCreative({ ad, size }: { ad: AdCampaign; size: 'leaderboard' | 'rectangle' | 'skyscraper' }) {
  const banner = size === 'leaderboard';
  const density = ad.density ?? 'normal';
  const dimensions = banner ? ({ compact: 'min-h-28', normal: 'min-h-36', large: 'min-h-56' }[density]) : size === 'skyscraper' ? ({ compact: 'min-h-80', normal: 'min-h-[460px]', large: 'min-h-[600px]' }[density]) : ({ compact: 'min-h-48', normal: 'min-h-[260px]', large: 'min-h-96' }[density]);
  const frame = ad.border === 'rounded' ? 'rounded-lg border border-border' : ad.border === 'line' ? 'border border-border' : '';
  const image = assetUrl(ad.image);
  if (ad.template === 'embed') return <div className={`overflow-hidden bg-muted ${dimensions} ${frame}`}>
    {ad.embedUrl ? <iframe title={ad.brand} src={ad.embedUrl} loading="lazy" sandbox="allow-scripts allow-popups" referrerPolicy="no-referrer" className={`w-full border-0 ${banner ? density === 'compact' ? 'h-28' : density === 'large' ? 'h-56' : 'h-36' : size === 'skyscraper' ? density === 'large' ? 'h-[600px]' : density === 'compact' ? 'h-80' : 'h-[460px]' : density === 'large' ? 'h-96' : density === 'compact' ? 'h-48' : 'h-[260px]'}`} /> : <div className={`grid place-items-center text-sm text-muted-foreground ${dimensions}`}>{ad.brand}</div>}
  </div>;
  if (ad.template === 'image') return <a href={ad.href} target="_blank" rel="noreferrer sponsored" aria-label={ad.brand} className={`relative block overflow-hidden bg-muted ${frame} ${banner ? density === 'compact' ? 'aspect-[7/1]' : density === 'large' ? 'aspect-[3/1]' : 'aspect-[5/1]' : size === 'skyscraper' ? 'aspect-[3/5]' : 'aspect-[6/5]'}`}>
    {image ? <img src={image} alt={ad.brand} loading="lazy" className={`absolute inset-0 size-full ${ad.fit === 'contain' ? 'object-contain' : 'object-cover'}`} /> : <span className="absolute inset-0 grid place-items-center text-muted-foreground">{ad.brand}</span>}
  </a>;
  const palette = !ad.palette || ad.palette === 'auto' ? ad.template === 'minimal' ? 'light' : ad.template === 'spotlight' ? 'meteor' : 'ink' : ad.palette;
  const align = ad.align ?? 'left';
  return <div className={`campaign-creative campaign-${palette} relative isolate flex overflow-hidden ${dimensions} ${frame}`}>
    {image && <img src={image} alt="" loading="lazy" className="absolute inset-0 -z-10 size-full object-cover campaign-image" style={{ '--campaign-image-opacity': (ad.imageOpacity ?? 25) / 100 } as React.CSSProperties} />}
    {ad.clickWhole && <a href={ad.href} target="_blank" rel="noreferrer sponsored" aria-label={ad.brand} className="absolute inset-0 z-10" />}
    <div className={`flex w-full gap-5 ${density === 'compact' ? 'p-4' : density === 'large' ? 'p-8' : 'p-6'} ${banner && align === 'left' ? 'flex-wrap items-center justify-between' : 'flex-col justify-between'} ${align === 'center' ? 'items-center text-center' : align === 'right' ? 'items-end text-right' : 'text-left'}`}>
      <div className="min-w-0 max-w-xl"><p className={`flex items-center gap-2 text-[11px] font-semibold uppercase ${align === 'center' ? 'justify-center' : align === 'right' ? 'justify-end' : ''}`}><span className="inline-block size-2 bg-current" />{ad.brand}</p><h3 className={`mt-3 break-words font-bold leading-tight ${density === 'compact' ? 'text-xl' : banner ? 'text-xl sm:text-3xl' : 'text-3xl'}`}>{ad.headline}</h3>{ad.description && <p className="mt-3 max-w-md break-words text-sm opacity-80">{ad.description}</p>}</div>
      {ad.cta && <Button asChild variant={ad.ctaStyle === 'link' ? 'link' : 'outline'} className={`relative z-20 w-fit shrink-0 border-current text-inherit ${ad.ctaStyle === 'solid' ? 'campaign-solid' : 'bg-transparent'} hover:bg-background hover:text-foreground`}><a href={ad.href} target="_blank" rel="noreferrer sponsored">{ad.cta}<ArrowUpRight /></a></Button>}
      {ad.template === 'spotlight' && !banner && <MoveUpRight className="size-16 opacity-25" aria-hidden />}
    </div>
  </div>;
}
