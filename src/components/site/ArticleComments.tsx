import { Suspense,useState } from 'react';
import { useQuery,useQueryClient,useSuspenseQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { MessageCircle,Send,Trash2,ChevronLeft,ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useAuth } from '@/lib/auth';
import { articleCommentsQuery } from '@/lib/comments';
import { getCommentModerator,postArticleComment,removeArticleComment } from '@/lib/comments.functions';
import { commentSchema } from '@/lib/comments-schema';

function CommentsList({slug,page,onPage}:{slug:string;page:number;onPage:(page:number)=>void}) {
 const {data}=useSuspenseQuery(articleCommentsQuery(slug,page));
 const {user}=useAuth();const query=useQueryClient();const remove=useServerFn(removeArticleComment);
 const {data:isAdmin}=useQuery({queryKey:['comment-moderator',user?.id??'guest'],queryFn:()=>getCommentModerator(),enabled:!!user,retry:false});
 const [busy,setBusy]=useState('');const [error,setError]=useState('');
 return <div className="mt-7"><div className="mb-4 flex items-center justify-between gap-3"><h3 className="text-sm font-semibold">{data.total} komentar</h3><span className="text-xs text-muted-foreground">Terbaru</span></div>{error&&<p role="alert" className="mb-4 text-sm text-destructive">{error}</p>}
   <div className="divide-y divide-border">{data.comments.map(c=><article id={`comment-${c.id}`} key={c.id} className="scroll-mt-6 py-5"><div className="flex items-start gap-3"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-secondary text-xs font-bold text-secondary-foreground">{c.author_name.slice(0,1).toUpperCase()}</span><div className="min-w-0 flex-1"><div className="flex flex-wrap items-baseline gap-x-3 gap-y-1"><h4 className="break-words text-sm font-semibold">{c.author_name}</h4><time className="text-[11px] text-muted-foreground">{new Date(c.created_at).toLocaleString('id-ID',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',timeZone:'Asia/Jakarta'})}</time></div><p className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed">{c.body}</p></div>{isAdmin&&<Button variant="ghost" size="icon" className="size-8 shrink-0 text-muted-foreground hover:text-destructive" title="Hapus komentar" aria-label={`Hapus komentar ${c.author_name}`} disabled={!!busy} onClick={async()=>{if(!window.confirm('Hapus komentar ini?'))return;setBusy(c.id);setError('');try{await remove({data:{id:c.id}});await query.invalidateQueries({queryKey:['article-comments',slug]});await query.invalidateQueries({queryKey:['comment-history']});if(data.comments.length===1&&page>0)onPage(page-1);}catch{setError('Komentar gagal dihapus. Coba kembali.');}finally{setBusy('');}}}><Trash2 className="size-4"/></Button>}</div></article>)}</div>
   {!data.total&&<p className="py-8 text-center text-sm text-muted-foreground">Belum ada komentar.</p>}
   {data.total>20&&<div className="mt-5 flex items-center justify-between border-t border-border pt-4"><Button variant="outline" size="sm" disabled={page===0} onClick={()=>onPage(page-1)}><ChevronLeft/>Sebelumnya</Button><span className="text-xs text-muted-foreground">{page+1} / {Math.ceil(data.total/20)}</span><Button variant="outline" size="sm" disabled={(page+1)*20>=data.total} onClick={()=>onPage(page+1)}>Berikutnya<ChevronRight/></Button></div>}
 </div>;
}
export function ArticleComments({slug}:{slug:string}) {
 const [name,setName]=useState('');const [body,setBody]=useState('');const [busy,setBusy]=useState(false);const [error,setError]=useState('');const [notice,setNotice]=useState('');const [page,setPage]=useState(0);
 const post=useServerFn(postArticleComment);const query=useQueryClient();
 return <section id="komentar" className="mt-12 scroll-mt-6 border-t border-foreground pt-6"><h2 className="flex items-center gap-2 text-2xl font-bold"><MessageCircle className="size-5 text-primary"/>Komentar</h2><form className="mt-6 space-y-4" onSubmit={async e=>{e.preventDefault();setError('');setNotice('');const valid=commentSchema.safeParse({article_slug:slug,author_name:name,body});if(!valid.success){setError(valid.error.issues[0]?.message??'Periksa komentarmu.');return;}setBusy(true);try{await post({data:valid.data});setBody('');setNotice('Komentar berhasil dikirim.');setPage(0);await query.invalidateQueries({queryKey:['article-comments',slug]});await query.invalidateQueries({queryKey:['comment-history']});}catch(e){setError(e instanceof Error?e.message:'Komentar gagal dikirim.');}finally{setBusy(false);}}}>
   <label className="block text-xs font-semibold">Nama<Input className="mt-2 max-w-sm" value={name} onChange={e=>setName(e.target.value)} required maxLength={80} autoComplete="name" disabled={busy}/></label>
   <label className="block text-xs font-semibold">Komentar<Textarea className="mt-2 min-h-28" value={body} onChange={e=>setBody(e.target.value)} required maxLength={2000} disabled={busy}/></label><div className="flex items-center justify-between"><span className="text-xs text-muted-foreground">{body.length} / 2000</span><Button size="sm" disabled={busy}><Send/>{busy?'Mengirim…':'Kirim komentar'}</Button></div>
   {error&&<p role="alert" className="text-sm text-destructive">{error}</p>}{notice&&<p role="status" className="text-sm text-primary">{notice}</p>}
 </form><Suspense fallback={<p className="py-8 text-sm text-muted-foreground">Memuat komentar…</p>}><CommentsList slug={slug} page={page} onPage={setPage}/></Suspense></section>;
}