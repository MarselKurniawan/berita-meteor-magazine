import { useEffect, useState } from 'react';
import { Plus, Trash2, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import { MediaField } from './MediaField';
import { AdCreative } from '@/components/site/AdCreative';
import { adPlacements, applyAdToAll, type AdCampaign, type AdPlacement } from '@/lib/ad-config';
import { supabase } from '@/integrations/supabase/client';
import { partnerWhatsApp,partnerPhoneSchema,DEFAULT_PARTNER_PHONE } from '@/lib/partner';

export function AdsEditor({ ads, onChange,partnerPhone,onBusyChange }: { ads: AdCampaign[]; onChange: (ads: AdCampaign[]) => void;partnerPhone:string;onBusyChange:(busy:boolean)=>void }) {
 const [placement, setPlacement] = useState<AdPlacement>('home-top');
 const [selected, setSelected] = useState(ads.find(a => a.placement === 'home-top')?.id ?? '');
 const [all, setAll] = useState(false);
 const [previewImage, setPreviewImage] = useState('');
 const [notice, setNotice] = useState('');
 const validPhone=partnerPhoneSchema.safeParse(partnerPhone);
 const partnerUrl=partnerWhatsApp(validPhone.success?validPhone.data:DEFAULT_PARTNER_PHONE);
 const campaigns = ads.filter(a => a.placement === placement);
 const ad = campaigns.find(a => a.id === selected) ?? campaigns[0];
 const position = adPlacements.find(p => p.id === placement) ?? adPlacements[0];
 useEffect(() => {
   let active = true; setPreviewImage('');
   const image = ad?.image ?? '';
   if (!image.startsWith('media:')) { setPreviewImage(image); return; }
   supabase.storage.from('editorial-media').createSignedUrl(image.slice(6),3600).then(({data})=>{ if(active)setPreviewImage(data?.signedUrl ?? ''); });
   return () => { active = false; };
 },[ad?.image]);
 const patch = (changes: Partial<AdCampaign>) => { if(ad)onChange(ads.map(a=>a.id===ad.id?{...a,...changes}:a)); };
 const field = (label: string, key: 'brand'|'headline'|'description'|'cta'|'href') => <label className="block text-sm font-medium">{label}<Input className="mt-2" value={ad?.[key] ?? ''} onChange={e=>patch({[key]:e.target.value})}/></label>;
 return <div className="space-y-6">
   <label className="block text-sm font-semibold">Posisi banner<select aria-label="Posisi banner" className="mt-2 h-10 w-full rounded-md border border-input bg-background px-3" value={placement} onChange={e=>{const next=adPlacements.find(p=>p.id===e.target.value);if(next){setPlacement(next.id);setSelected('');setAll(false);setNotice('');}}}>{adPlacements.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
   <div className="flex flex-wrap gap-2">{campaigns.map((a,i)=><Button key={a.id} type="button" variant={ad?.id===a.id?'secondary':'outline'} onClick={()=>{setSelected(a.id);setAll(false);setNotice('');}}>{i+1}. {a.brand}</Button>)}<Button type="button" variant="outline" onClick={()=>{const id=crypto.randomUUID();onChange([...ads,{id,placement,enabled:false,brand:'Meteor Partner',headline:'Cerita baru dimulai di sini.',description:'Temukan pilihan terbaik untuk hari ini.',cta:'Jadi partner',href:partnerUrl,usePartnerContact:true,image:'',template:'spotlight',fit:'cover'}]);setSelected(id);setAll(false);}}><Plus/>Tambah iklan</Button></div>
   {ad ? <>
     <div className="flex items-center justify-between border-y border-border py-4"><label className="flex items-center gap-3 text-sm font-semibold"><Switch aria-label="Aktifkan iklan ini" checked={ad.enabled} onCheckedChange={enabled=>patch({enabled})}/>Aktifkan iklan ini</label><Button type="button" variant="ghost" size="icon" title="Hapus iklan" aria-label="Hapus iklan ini" onClick={()=>{if(window.confirm('Hapus iklan ini?'))onChange(ads.filter(a=>a.id!==ad.id));}}><Trash2/></Button></div>
     <div className="grid gap-5 sm:grid-cols-2">{field('Nama brand','brand')}<label className="text-sm font-medium">Template<select aria-label="Template iklan" className="mt-2 h-9 w-full rounded-md border border-input bg-background px-3" value={ad.template} onChange={e=>{const template=e.target.value;if(template==='image'||template==='editorial'||template==='spotlight'||template==='minimal')patch({template});}}><option value="image">Full gambar</option><option value="editorial">Editorial · hitam</option><option value="spotlight">Spotlight · merah</option><option value="minimal">Minimal · terang</option></select></label></div>
     {ad.template !== 'image' && <>{field('Headline iklan','headline')}{field('Deskripsi iklan','description')}{field('Teks tombol','cta')}</>}
     <label className="flex items-center gap-3 text-sm font-medium"><Switch aria-label="Gunakan WhatsApp partner" checked={ad.usePartnerContact} onCheckedChange={usePartnerContact=>patch({usePartnerContact})}/>Gunakan WhatsApp partner</label>
     {ad.usePartnerContact?<p className="break-all text-xs text-muted-foreground">WhatsApp partner · {partnerPhone}</p>:field('Tautan iklan','href')}
     <MediaField label={ad.template==='image'?'Gambar banner':'Gambar latar (opsional)'} value={ad.image} onChange={image=>patch({image})} onBusyChange={onBusyChange}/>
     {ad.template==='image' && <label className="block text-sm font-medium">Tampilan gambar<select aria-label="Tampilan gambar" className="ml-3 rounded-md border border-input bg-background p-2" value={ad.fit} onChange={e=>patch({fit:e.target.value==='contain'?'contain':'cover'})}><option value="cover">Penuhi banner</option><option value="contain">Tampilkan gambar utuh</option></select></label>}
     <section className="border-t border-border pt-5"><h3 className="mb-3 text-xs font-semibold uppercase text-muted-foreground">Pratinjau · {position.name}</h3><div className={position.size==='leaderboard'?'':'max-w-xs'}><AdCreative ad={{...ad,image:previewImage,...(ad.usePartnerContact?{href:partnerUrl}:{})}} size={position.size}/></div></section>
     <div className="flex flex-wrap items-center gap-4 border-t border-border pt-5"><label className="flex items-center gap-2 text-sm"><Checkbox checked={all} onCheckedChange={v=>setAll(v===true)}/>Terapkan desain ke semua posisi</label><Button type="button" variant="outline" disabled={!all} onClick={()=>{onChange(applyAdToAll(ads,ad));setAll(false);setNotice('Semua posisi diperbarui. Simpan perubahan untuk menerbitkan.');}}><Copy/>Terapkan</Button></div>
     {notice && <p role="status" className="text-sm text-primary">{notice}</p>}
   </> : <p className="py-6 text-sm text-muted-foreground">Belum ada iklan di posisi ini.</p>}
 </div>;
}