import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import { z } from 'zod';
import type { Database } from '@/integrations/supabase/types';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { assertAdmin } from './cms-schema';
import { commentSchema, commentsPageSchema } from './comments-schema';

function publicCommentsClient(url:string|undefined,key:string|undefined) {
 if(!url||!key)throw new Error('Komentar belum tersedia.');
 return createClient<Database>(url,key,{auth:{persistSession:false,autoRefreshToken:false},global:{fetch:(input,init)=>{const h=new Headers(init?.headers);if(key.startsWith('sb_')&&h.get('Authorization')===`Bearer ${key}`)h.delete('Authorization');h.set('apikey',key);return fetch(input,{...init,headers:h});}}});
}
export const getArticleComments=createServerFn({method:'GET'}).inputValidator((v:unknown)=>commentsPageSchema.parse(v)).handler(async({data})=>{
 const result=await publicCommentsClient(process.env['SUPABASE_URL'],process.env['SUPABASE_PUBLISHABLE_KEY']).from('article_comments').select('id,article_slug,author_name,body,created_at',{count:'exact'}).eq('article_slug',data.slug).is('deleted_at',null).order('created_at',{ascending:false}).order('id',{ascending:false}).range(data.page*20,data.page*20+19);
 if(result.error)throw new Error('Komentar belum dapat dimuat.');return {comments:result.data,total:result.count??0};
});
export const postArticleComment=createServerFn({method:'POST'}).inputValidator((v:unknown)=>commentSchema.parse(v)).handler(async({data})=>{
 const {error}=await publicCommentsClient(process.env['SUPABASE_URL'],process.env['SUPABASE_PUBLISHABLE_KEY']).from('article_comments').insert(data);
 if(error)throw new Error('Komentar gagal dikirim. Artikel mungkin sudah tidak tersedia.');return {ok:true};
});
export const getCommentModerator=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).handler(async({context})=>{
 const {data,error}=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'});
 if(error)throw new Error('Akses komentar tidak dapat diperiksa.');return data===true;
});
export const removeArticleComment=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator((v:unknown)=>z.object({id:z.uuid()}).parse(v)).handler(async({data,context})=>{
 const {data:role,error:roleError}=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'});assertAdmin(!roleError&&role===true);
 const result=await context.supabase.from('article_comments').update({deleted_at:new Date().toISOString()}).eq('id',data.id).is('deleted_at',null).select('id');
 if(result.error||!result.data?.length)throw new Error('Komentar gagal dihapus atau sudah tidak tersedia.');return {ok:true};
});
export const getCommentHistory=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator((v:unknown)=>z.object({page:z.number().int().min(0).max(10000)}).parse(v)).handler(async({data,context})=>{
 const {data:role,error}=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'});assertAdmin(!error&&role===true);
 const result=await context.supabase.from('article_comments').select('id,article_slug,author_name,body,created_at,deleted_at,articles(title,status)',{count:'exact'}).order('created_at',{ascending:false}).order('id',{ascending:false}).range(data.page*25,data.page*25+24);
 if(result.error)throw new Error('Riwayat komentar gagal dimuat.');return {comments:result.data,total:result.count??0};
});