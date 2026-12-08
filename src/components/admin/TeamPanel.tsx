import { useState } from 'react';
import { useQuery,useQueryClient } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { UserPlus,ShieldCheck,PenLine,X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { listTeam,addWriter,removeWriter } from '@/lib/team.functions';

export function TeamPanel(){
 const list=useServerFn(listTeam);const add=useServerFn(addWriter);const remove=useServerFn(removeWriter);const query=useQueryClient();
 const team=useQuery({queryKey:['team'],queryFn:()=>list()});
 const [email,setEmail]=useState('');const [busy,setBusy]=useState(false);const [msg,setMsg]=useState('');const [err,setErr]=useState('');
 return <div className="mt-7 max-w-3xl space-y-8">
  <form className="rounded-xl border border-border bg-card p-5" onSubmit={async e=>{e.preventDefault();setBusy(true);setMsg('');setErr('');try{const r=await add({data:{email}});if(r.ok){setMsg('Penulis ditambahkan.');setEmail('');await query.invalidateQueries({queryKey:['team']});}else setErr(r.error);}catch{setErr('Penulis gagal ditambahkan.');}finally{setBusy(false);}}}>
   <h2 className="font-bold">Tambah penulis</h2><p className="mt-1 text-sm text-muted-foreground">Penulis harus sudah mendaftar dan mengonfirmasi email di halaman masuk redaksi.</p>
   <div className="mt-4 flex flex-col gap-3 sm:flex-row"><Input type="email" required aria-label="Email penulis" placeholder="email@penulis.com" value={email} onChange={e=>setEmail(e.target.value)}/><Button disabled={busy}><UserPlus/>{busy?'Menambahkan…':'Beri akses penulis'}</Button></div>
   {msg&&<p role="status" className="mt-3 text-sm text-primary">{msg}</p>}{err&&<p role="alert" className="mt-3 text-sm text-destructive">{err}</p>}
  </form>
  <div className="divide-y divide-border rounded-xl border border-border bg-card">{team.isPending?<p className="p-5 text-sm text-muted-foreground">Memuat tim…</p>:team.isError?<p className="p-5 text-sm text-destructive">Tim redaksi gagal dimuat.</p>:team.data.map(m=><div key={m.userId} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 p-4"><span className="grid size-9 place-items-center rounded-full bg-accent text-primary">{m.role==='admin'?<ShieldCheck className="size-4"/>:<PenLine className="size-4"/>}</span><div className="min-w-0"><p className="truncate font-medium">{m.email}</p><p className="text-xs text-muted-foreground">{m.role==='admin'?'Admin · akses penuh':'Penulis · artikel sendiri'}</p></div>{m.role==='writer'&&<Button variant="ghost" size="sm" aria-label={'Cabut akses '+m.email} onClick={async()=>{if(!window.confirm('Cabut akses penulis ini?'))return;await remove({data:{userId:m.userId}});await query.invalidateQueries({queryKey:['team']});}}><X/>Cabut</Button>}</div>)}</div>
 </div>;
}
