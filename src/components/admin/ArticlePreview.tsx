import { useEffect,useState } from 'react';
import { Sheet,SheetContent,SheetHeader,SheetTitle,SheetDescription } from '@/components/ui/sheet';
import { RichArticle } from '@/components/site/RichArticle';
import { supabase } from '@/integrations/supabase/client';
import { catName } from '@/lib/news';
import type { EditorialArticle } from '@/lib/cms-schema';
import { assetUrl } from '@/lib/media-url';

function useMediaUrl(value:string){
 const [url,setUrl]=useState('');
 useEffect(()=>{let active=true;setUrl('');if(!value)return;if(!value.startsWith('media:')){setUrl(assetUrl(value));return;}
  supabase.storage.from('editorial-media').createSignedUrl(value.slice(6),3600).then(({data})=>{if(active)setUrl(data?.signedUrl??'');});return()=>{active=false;};},[value]);
 return url;
}
export function ArticlePreview({article,open,onOpenChange}:{article:EditorialArticle|null;open:boolean;onOpenChange:(open:boolean)=>void}){
 const image=useMediaUrl(article?.image??'');const video=useMediaUrl(article?.cover_video??'');
 return <Sheet open={open} onOpenChange={onOpenChange}><SheetContent side="right" className="w-full overflow-y-auto p-0 sm:max-w-3xl">
  <SheetHeader className="sticky top-0 z-10 border-b border-border bg-background/95 px-6 py-4 backdrop-blur"><SheetTitle>Pratinjau artikel</SheetTitle><SheetDescription>Tampilan seperti yang dilihat pembaca.</SheetDescription></SheetHeader>
  {article&&<article className="px-6 pb-16 pt-8 sm:px-10">
   <p className="text-xs font-bold uppercase tracking-widest text-primary">{catName(article.category)}</p>
   <h1 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">{article.title||'Judul artikel'}</h1>
   {article.excerpt&&<p className="mt-4 text-lg text-muted-foreground">{article.excerpt}</p>}
   <p className="mt-5 text-sm text-muted-foreground">{article.author} · {new Date(article.published_at).toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})} · {article.read_min} menit baca</p>
   <div className="mt-7 aspect-video overflow-hidden rounded-lg bg-muted">{video?<video src={video} poster={image||undefined} controls className="size-full object-cover"/>:image?<img src={image} alt="" className="size-full object-cover"/>:<div className="grid size-full place-items-center text-sm text-muted-foreground">Belum ada sampul</div>}</div>
   <div className="mt-8"><RichArticle value={article.body_rich} body={article.body} ads={false}/></div>
  </article>}
 </SheetContent></Sheet>;
}
