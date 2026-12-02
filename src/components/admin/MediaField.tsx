import { useState } from 'react';
import { Upload } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { supabase } from '@/integrations/supabase/client';
export function MediaField({label,value,onChange,video=false}:{label:string;value:string;onChange:(value:string)=>void;video?:boolean}) {
 const [busy,setBusy]=useState(false); const [error,setError]=useState('');
 return <div className="space-y-2"><label className="text-sm font-semibold">{label}<Input className="mt-2" value={value} onChange={e=>onChange(e.target.value)} placeholder="https://…" /></label><label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-primary"><Upload className="size-4"/>{busy?'Mengunggah…':'Unggah '+(video?'video':'foto')}<input aria-label={'Unggah '+label} className="sr-only" type="file" accept={video?'video/mp4,video/webm':'image/png,image/jpeg,image/webp'} disabled={busy} onChange={async e=>{ const file=e.target.files?.[0]; if(!file)return; setBusy(true);setError('');try {const path=crypto.randomUUID()+'.'+(file.name.split('.').at(-1)??'bin');const {error}=await supabase.storage.from('editorial-media').upload(path,file); if(error)throw error;onChange('media:'+path);}catch{setError('Unggahan gagal. Periksa ukuran dan jenis berkas.');}finally{setBusy(false); e.target.value='';}}}/></label>{error&&<p role="alert" className="text-sm text-destructive">{error}</p>}</div>;
}
