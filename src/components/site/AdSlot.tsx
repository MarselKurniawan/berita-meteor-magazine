import { useState } from 'react';
import { ChevronLeft, ChevronRight,X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSiteContent } from '@/lib/cms';
import { adPlacements, selectAds, type AdPlacement } from '@/lib/ad-config';
import { AdCreative } from './AdCreative';
import { partnerWhatsApp } from '@/lib/partner';
export function AdSlot({placement,className=''}:{placement:AdPlacement;className?:string}) {
 const { settings } = useSiteContent();
 const [index,setIndex] = useState(0);
 const [closed,setClosed] = useState(false);
 const ads = selectAds(settings.adCampaigns,placement);
 const ad = ads[index % Math.max(ads.length,1)];
 const position = adPlacements.find(p => p.id === placement);
 if (!ad || !position || closed) return null;
 return <aside aria-label={`Iklan ${position.name}`} className={`overflow-hidden ${className}`}>
   <div className="flex h-8 items-center justify-between gap-3 text-[10px] text-muted-foreground"><span className="min-w-0 truncate">Iklan / {ad.brand}</span><div className="flex shrink-0 items-center gap-2">{ads.length > 1 && <><Button type="button" variant="ghost" size="icon" className="size-6" aria-label={`Iklan sebelumnya ${position.name}`} onClick={()=>setIndex(i=>(i+ads.length-1)%ads.length)}><ChevronLeft className="size-3"/></Button><span>{index % ads.length + 1} / {ads.length}</span><Button type="button" variant="ghost" size="icon" className="size-6" aria-label={`Iklan berikutnya ${position.name}`} onClick={()=>setIndex(i=>(i+1)%ads.length)}><ChevronRight className="size-3"/></Button></>}<Button type="button" variant="ghost" size="icon" className="size-7" title="Tutup iklan" aria-label={`Tutup iklan ${position.name}`} onClick={()=>setClosed(true)}><X className="size-3"/></Button></div></div>
   <AdCreative ad={ad.usePartnerContact?{...ad,href:partnerWhatsApp(settings.partnerWhatsApp)}:ad} size={position.size}/>
 </aside>;
}
