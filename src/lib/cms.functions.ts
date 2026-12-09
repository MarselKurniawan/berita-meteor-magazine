import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import { z } from 'zod';
import type { Database, Json } from '@/integrations/supabase/types';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { articleSchema, shortSchema, settingsSchema, parseSettings, assertAdmin, canSetStatus, type EditorRole } from './cms-schema';
import type { Article, Short } from './news';
import { readRichDocument } from './rich-text';
import { assetUrl } from './media-url';

export const getPublicContent = createServerFn({ method: 'GET' }).handler(async () => {
  const url = process.env['SUPABASE_URL']; const key = process.env['SUPABASE_PUBLISHABLE_KEY'];
  if (!url || !key) throw new Error('Penyimpanan situs belum tersedia.');
  const client = createClient<Database>(url, key, { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: (input, init) => { const headers = new Headers(init?.headers); if (key.startsWith('sb_') && headers.get('Authorization') === `Bearer ${key}`) headers.delete('Authorization'); headers.set('apikey',key); return fetch(input,{...init,headers}); } } });
  const [news, videos, config] = await Promise.all([client.from('articles').select('*').eq('status','published').order('published_at',{ascending:false}).limit(500), client.from('shorts').select('*').eq('status','published').order('created_at',{ascending:false}).limit(100), client.from('site_settings').select('data').eq('id',1).single()]);
  if (news.error || videos.error || config.error) throw new Error('Konten belum dapat dimuat.');
   const settings = parseSettings(config.data.data);
  const resolve = async (value: string) => { if (!value.startsWith('media:')) return assetUrl(value); const { data, error } = await client.storage.from('editorial-media').createSignedUrl(value.slice(6),3600); if (error) return ''; return data.signedUrl; };
   const articles: Article[] = await Promise.all(news.data.map(async a => ({ ...a, body_rich:readRichDocument(a.body_rich), image: await resolve(a.image), cover_video: await resolve(a.cover_video), readMin: a.read_min, date: new Date(a.published_at).toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Jakarta'}) })));
  const shorts: Short[] = await Promise.all(videos.data.map(async s => ({...s,src:await resolve(s.src),poster:await resolve(s.poster),likes:0,comments:[]})));
  settings.ads.image = await resolve(settings.ads.image);
   settings.adCampaigns = await Promise.all(settings.adCampaigns.filter(ad => ad.enabled).map(async ad => ({ ...ad, image: await resolve(ad.image) })));
  return { articles, shorts, settings };
});
async function editorRole(supabase: { rpc: (fn: 'has_role', args: { _user_id: string; _role: 'admin'|'writer'|'user' }) => PromiseLike<{ data: boolean | null; error: unknown }> }, userId: string): Promise<EditorRole|null> {
  const admin = await supabase.rpc('has_role',{_user_id:userId,_role:'admin'}); if (!admin.error && admin.data === true) return 'admin';
  const writer = await supabase.rpc('has_role',{_user_id:userId,_role:'writer'}); if (!writer.error && writer.data === true) return 'writer';
  return null;
}
export const getAdminContent = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).handler(async ({context}) => {
  const role = await editorRole(context.supabase, context.userId); if (!role) throw new Error('Akses hanya untuk tim redaksi.');
  let articleQuery = context.supabase.from('articles').select('*').order('updated_at',{ascending:false}).limit(500);
  if (role === 'writer') articleQuery = articleQuery.eq('author_id', context.userId);
  const [articles,shorts,settings] = await Promise.all([articleQuery, role==='admin'?context.supabase.from('shorts').select('*').order('created_at',{ascending:false}).limit(100):Promise.resolve({data:[],error:null}), context.supabase.from('site_settings').select('data').eq('id',1).single()]);
  if(articles.error || shorts.error || settings.error) throw new Error('Gagal memuat ruang redaksi.');
  return { role, userId: context.userId, articles:articles.data.map(a=>({...a,body_rich:readRichDocument(a.body_rich)})), shorts:shorts.data ?? [], settings:parseSettings(settings.data.data) };
});
export const saveArticle = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator((input:unknown)=>articleSchema.parse(input)).handler(async ({data,context})=>{
  const role = await editorRole(context.supabase, context.userId); if (!role) throw new Error('Akses hanya untuk tim redaksi.');
  if (!canSetStatus(role, data.status)) throw new Error('Akses: hanya admin yang dapat menerbitkan atau menolak artikel.');
  const {review_note:_note,...input} = data; const row = {...input, body_rich:data.body_rich as Json, updated_at:new Date().toISOString()};
  if (role === 'writer') {
    const existing = await context.supabase.from('articles').select('author_id,status').eq('slug',data.slug).maybeSingle();
    if (existing.data && (existing.data.author_id !== context.userId || existing.data.status === 'published')) throw new Error('Akses: artikel ini tidak dapat kamu ubah.');
    const {error} = await context.supabase.from('articles').upsert({...row, author_id:context.userId}); if(error) throw new Error('Artikel gagal disimpan.'); return {ok:true};
  }
  const {error}=await context.supabase.from('articles').upsert(row); if(error) throw new Error('Artikel gagal disimpan.'); return {ok:true};
});
export const reviewArticle = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator((input:unknown)=>z.object({slug:z.string().min(1),decision:z.enum(['approve','reject']),note:z.string().max(1000).default('')}).parse(input)).handler(async ({data,context})=>{
  const {data:allowed}=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'}); assertAdmin(allowed===true);
  const {error}=await context.supabase.from('articles').update({status:data.decision==='approve'?'published':'rejected',review_note:data.decision==='approve'?'':data.note,updated_at:new Date().toISOString()}).eq('slug',data.slug); if(error) throw new Error('Keputusan gagal disimpan.'); return {ok:true};
});
export const saveShort = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator((input:unknown)=>shortSchema.parse(input)).handler(async ({data,context})=>{
  const {data:allowed}=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'}); assertAdmin(allowed===true);
  const {error}=await context.supabase.from('shorts').upsert(data); if(error) throw new Error('Shorts gagal disimpan.'); return {ok:true};
});
export const saveSettings = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator((input:unknown)=>settingsSchema.parse(input)).handler(async ({data,context})=>{
  const {data:allowed}=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'}); assertAdmin(allowed===true);
  const {error}=await context.supabase.from('site_settings').update({data:data as unknown as NonNullable<Json>}).eq('id',1); if(error) throw new Error('Pengaturan gagal disimpan.'); return {ok:true};
});
export const deleteContent = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator((input:unknown)=>z.object({table:z.enum(['articles','shorts']),id:z.string().min(1)}).parse(input)).handler(async ({data,context})=>{
 const role=await editorRole(context.supabase,context.userId); if(!role || (role==='writer' && data.table!=='articles')) throw new Error('Akses hanya untuk admin.');
 const result = data.table === 'articles'
   ? await context.supabase.from('articles').delete({count:'exact'}).eq('slug',data.id)
   : await context.supabase.from('shorts').delete().eq('id',data.id);
 if(result.error || result.count===0) throw new Error('Konten gagal dihapus.'); return {ok:true};
});
