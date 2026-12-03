import { StorageClient } from '@supabase/storage-js';
import { supabase } from '@/integrations/supabase/client';

export async function uploadEditorialMedia(file:File,onProgress:(percent:number)=>void) {
 const {data,error}=await supabase.auth.getSession();
 const token=data.session?.access_token;
 const url=import.meta.env['VITE_SUPABASE_URL'];const key=import.meta.env['VITE_SUPABASE_PUBLISHABLE_KEY'];
 if(error||!token||!url||!key)throw new Error('Masuk kembali untuk mengunggah.');
 const xhrFetch:typeof fetch=(input,init)=>new Promise((resolve,reject)=>{
   const xhr=new XMLHttpRequest();
   const target=typeof input==='string'?input:input instanceof URL?input.href:input.url;
   xhr.open(init?.method??'POST',target);
   const headers=new Headers(init?.headers);headers.forEach((v,k)=>xhr.setRequestHeader(k,v));
   xhr.upload.onprogress=e=>{if(e.lengthComputable)onProgress(Math.round(e.loaded/e.total*100));};
   xhr.onload=()=>resolve(new Response(xhr.responseText,{status:xhr.status,statusText:xhr.statusText,headers:{'Content-Type':xhr.getResponseHeader('Content-Type')??'application/json'}}));
   xhr.onerror=()=>reject(new Error('Koneksi terputus. Coba unggah kembali.'));
   xhr.ontimeout=()=>reject(new Error('Unggahan terlalu lama. Coba kembali.'));
   xhr.timeout=300000;
   const body=init?.body;
   if(body instanceof ReadableStream){reject(new Error('Jenis berkas tidak didukung.'));return;}
   xhr.send(body??null);
 });
 const storage=new StorageClient(`${url.replace(/\/$/,'')}/storage/v1`,{Authorization:`Bearer ${token}`,apikey:key},xhrFetch);
 const extension=file.name.split('.').at(-1)??'bin';const path=`${crypto.randomUUID()}.${extension}`;
 const result=await storage.from('editorial-media').upload(path,file,{contentType:file.type,upsert:false});
 if(result.error)throw new Error('Unggahan gagal. Periksa ukuran dan jenis berkas.');
 onProgress(100);return `media:${path}`;
}