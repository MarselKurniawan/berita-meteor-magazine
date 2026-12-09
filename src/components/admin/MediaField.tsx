import { useEffect,useRef,useState } from 'react';
import { Upload,CheckCircle2,ImageIcon,Film } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { uploadEditorialMedia } from '@/lib/upload-media';
import { assetUrl } from '@/lib/media-url';
export function MediaField({label,value,onChange,video=false,onBusyChange}:{label:string;value:string;onChange:(value:string)=>void;video?:boolean;onBusyChange?:(busy:boolean)=>void}) {
 const input=useRef<HTMLInputElement>(null);
 const [busy,setBusy]=useState(false);const [error,setError]=useState('');const [progress,setProgress]=useState(0);
 const [fileName,setFileName]=useState('');const [complete,setComplete]=useState(false);const [preview,setPreview]=useState('');const [previewError,setPreviewError]=useState(false);
 useEffect(()=>{
   let active=true;setPreview('');setPreviewError(false);
   if(!value)return;
   if(!value.startsWith('media:')){if(value.startsWith('https://')||value.startsWith('/__l5e/')||value.startsWith('__l5e/'))setPreview(assetUrl(value));return;}
   supabase.storage.from('editorial-media').createSignedUrl(value.slice(6),3600).then(({data,error})=>{if(active){setPreview(data?.signedUrl??'');setPreviewError(!!error);}});
   return()=>{active=false;};
 },[value]);
 return <div className="space-y-3"><label className="block text-sm font-semibold">{label}<Input className="mt-2" value={value} disabled={busy} onChange={e=>{setComplete(false);onChange(e.target.value);}} placeholder="https://…" /></label>
   <div className="flex items-center gap-3"><Button type="button" variant="outline" size="sm" disabled={busy} onClick={()=>input.current?.click()}><Upload/>{busy?'Mengunggah…':'Unggah '+(video?'video':'foto')}</Button><span className="text-xs text-muted-foreground">{video?'MP4 / WebM':'JPG / PNG / WebP'}</span></div>
   <input ref={input} aria-label={'Unggah '+label} className="sr-only" type="file" accept={video?'video/mp4,video/webm':'image/png,image/jpeg,image/webp'} disabled={busy} onChange={async e=>{
     const file=e.target.files?.[0];if(!file)return;const target=e.target;
     setBusy(true);onBusyChange?.(true);setError('');setProgress(0);setComplete(false);setFileName(file.name);
     try{const ref=await uploadEditorialMedia(file,setProgress);onChange(ref);setComplete(true);}catch(e){setError(e instanceof Error?e.message:'Unggahan gagal. Coba kembali.');}finally{setBusy(false);onBusyChange?.(false);target.value='';}
   }}/>
   {(busy||complete)&&<div role="status" className="border-l-2 border-primary bg-secondary px-4 py-3"><div className="flex items-center justify-between gap-3 text-xs"><span className="min-w-0 truncate font-medium">{fileName}</span><span className="shrink-0 font-bold text-primary">{progress}%</span></div><progress aria-label={`Progres unggah ${label}`} max={100} value={progress} className="upload-progress mt-2 h-1.5 w-full"/><p className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">{complete?<><CheckCircle2 className="size-3 text-primary"/>Unggahan selesai</>:progress===100?'Memproses berkas…':'Mengunggah berkas…'}</p></div>}
   {error&&<p role="alert" className="text-sm text-destructive">{error}</p>}
   {preview&&!previewError&&<div className="max-w-md overflow-hidden rounded-md border border-border bg-muted">{video?<video aria-label={`Pratinjau ${label}`} src={preview} controls playsInline preload="metadata" className="aspect-video w-full object-contain" onError={()=>setPreviewError(true)}/>:<img src={preview} alt={`Pratinjau ${label}`} className="max-h-64 w-full object-contain" onError={()=>setPreviewError(true)}/>}</div>}
   {previewError&&<p className="flex items-center gap-2 text-xs text-muted-foreground">{video?<Film className="size-4"/>:<ImageIcon className="size-4"/>}Pratinjau belum tersedia. Periksa tautan berkas.</p>}
 </div>;
}
