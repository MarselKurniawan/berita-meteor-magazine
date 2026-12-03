import { Suspense,useState } from 'react';
import { Link } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { ArrowUpRight,MessageCircle,ChevronLeft,ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { commentHistoryQuery } from '@/lib/comments';

function HistoryPage({page,onPage}:{page:number;onPage:(page:number)=>void}) {
 const {data}=useSuspenseQuery(commentHistoryQuery(page));
 return <><div className="mb-6 flex items-center gap-3 border-b border-border pb-5"><MessageCircle className="size-5 text-primary"/><span className="font-semibold">{data.total} aktivitas komentar</span></div><div className="divide-y divide-border">{data.comments.map(c=>{
 const title=c.articles?.title??c.article_slug;
 const content=<><div className="flex items-start justify-between gap-4"><div className="min-w-0"><p className="break-words text-sm font-semibold">{c.author_name}<span className="ml-3 font-normal text-muted-foreground">{new Date(c.created_at).toLocaleString('id-ID',{timeZone:'Asia/Jakarta'})}</span></p><p className="mt-2 break-words text-sm text-muted-foreground">{c.body}</p><p className="mt-3 text-xs font-medium text-primary">{title}</p>{c.deleted_at&&<p className="mt-2 text-xs text-muted-foreground">Dihapus · {new Date(c.deleted_at).toLocaleString('id-ID',{timeZone:'Asia/Jakarta'})}</p>}</div><ArrowUpRight className="size-4 shrink-0 text-primary"/></div></>;
 return c.articles?.status==='published'?<Link key={c.id} to="/artikel/$slug" params={{slug:c.article_slug}} hash={c.deleted_at?'komentar':`comment-${c.id}`} className="block py-5 hover:bg-muted/40">{content}</Link>:<div key={c.id} className="py-5">{content}<p className="mt-2 text-xs text-muted-foreground">Artikel belum terbit.</p></div>;
 })}</div>{!data.total&&<p className="py-12 text-center text-sm text-muted-foreground">Belum ada aktivitas komentar.</p>}{data.total>25&&<div className="mt-6 flex items-center justify-between"><Button variant="outline" size="sm" disabled={!page} onClick={()=>onPage(page-1)}><ChevronLeft/>Sebelumnya</Button><span className="text-xs text-muted-foreground">{page+1} / {Math.ceil(data.total/25)}</span><Button variant="outline" size="sm" disabled={(page+1)*25>=data.total} onClick={()=>onPage(page+1)}>Berikutnya<ChevronRight/></Button></div>}</>;
}
export function CommentHistory(){const [page,setPage]=useState(0);return <section className="mt-7 max-w-4xl"><Suspense fallback={<p className="text-sm text-muted-foreground">Memuat riwayat…</p>}><HistoryPage page={page} onPage={setPage}/></Suspense></section>;}