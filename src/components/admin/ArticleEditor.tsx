import { useState } from 'react';
import { EditorContent,useEditor,useEditorState } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import TextAlign from '@tiptap/extension-text-align';
import Placeholder from '@tiptap/extension-placeholder';
import { Bold,Italic,Underline,Strikethrough,List,ListOrdered,Quote,Link2,Unlink,Undo2,Redo2,Heading2,Heading3,AlignLeft,AlignCenter,AlignRight,Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog,DialogContent,DialogHeader,DialogTitle,DialogDescription } from '@/components/ui/dialog';
import { legacyDocument,readRichDocument,safeArticleLink,type RichNode } from '@/lib/rich-text';
import type { JSONContent } from '@tiptap/core';

function editorDocument(node:RichNode):JSONContent {
 return {type:node.type,...(node.text!==undefined?{text:node.text}:{}),...(node.content?{content:node.content.map(editorDocument)}:{}),...(node.attrs?{attrs:node.attrs}:{}),...(node.marks?{marks:node.marks.map(m=>({type:m.type,...(m.attrs?{attrs:m.attrs}:{})}))}:{})};
}

export function ArticleEditor({value,body,onChange}:{value:RichNode|null;body:string[];onChange:(rich:RichNode,body:string[])=>void}) {
 const [linkOpen,setLinkOpen]=useState(false);const [link,setLink]=useState('');const [linkError,setLinkError]=useState('');
 const editor=useEditor({
   immediatelyRender:false,
   extensions:[StarterKit.configure({heading:{levels:[2,3]},link:{openOnClick:false,autolink:false,protocols:['https','http','mailto']}}),TextAlign.configure({types:['heading','paragraph']}),Placeholder.configure({placeholder:'Tulis isi artikel…'})],
   content:editorDocument(value??legacyDocument(body)),
   editorProps:{attributes:{class:'rich-article min-h-80 px-5 py-6 outline-none sm:px-8',role:'textbox','aria-label':'Isi artikel','aria-multiline':'true'}},
   onUpdate:({editor})=>{const rich=readRichDocument(editor.getJSON());if(rich)onChange(rich,editor.getText({blockSeparator:'\n\n'}).split('\n\n'));},
 });
 const state=useEditorState({editor,selector:({editor:e})=>({bold:e?.isActive('bold'),italic:e?.isActive('italic'),underline:e?.isActive('underline'),strike:e?.isActive('strike'),h2:e?.isActive('heading',{level:2}),h3:e?.isActive('heading',{level:3}),bullet:e?.isActive('bulletList'),ordered:e?.isActive('orderedList'),quote:e?.isActive('blockquote'),link:e?.isActive('link'),left:e?.isActive({textAlign:'left'}),center:e?.isActive({textAlign:'center'}),right:e?.isActive({textAlign:'right'}),undo:e?.can().undo(),redo:e?.can().redo(),words:e?.getText().trim().split(/\s+/).filter(Boolean).length??0})});
 const tool=(name:string,Icon:typeof Bold,action:()=>void,active=false,disabled=false)=><Button type="button" key={name} variant={active?'secondary':'ghost'} size="icon" className={`size-8 shrink-0 ${active?'text-primary':''}`} title={name} aria-label={name} aria-pressed={active} disabled={!editor||disabled} onClick={action}><Icon className="size-4"/></Button>;
 const wordCount=state?.words || body.join(' ').trim().split(/\s+/).filter(Boolean).length;
 return <section className="space-y-3"><div className="flex items-center justify-between"><h2 className="text-sm font-semibold">Isi artikel</h2><span className="text-xs text-muted-foreground">{wordCount} kata</span></div>
   <div className="overflow-hidden rounded-md border border-input bg-card">
     <div role="toolbar" aria-label="Format artikel" className="flex flex-wrap items-center gap-1 border-b border-border bg-muted/50 p-2">
       {tool('Urungkan',Undo2,()=>editor?.chain().focus().undo().run(),false,!state?.undo)}{tool('Ulangi',Redo2,()=>editor?.chain().focus().redo().run(),false,!state?.redo)}<span className="mx-1 h-5 border-l border-border"/>
       {tool('Judul bagian',Heading2,()=>editor?.chain().focus().toggleHeading({level:2}).run(),state?.h2)}{tool('Subjudul',Heading3,()=>editor?.chain().focus().toggleHeading({level:3}).run(),state?.h3)}
       {tool('Tebal',Bold,()=>editor?.chain().focus().toggleBold().run(),state?.bold)}{tool('Miring',Italic,()=>editor?.chain().focus().toggleItalic().run(),state?.italic)}{tool('Garis bawah',Underline,()=>editor?.chain().focus().toggleUnderline().run(),state?.underline)}{tool('Coret',Strikethrough,()=>editor?.chain().focus().toggleStrike().run(),state?.strike)}<span className="mx-1 h-5 border-l border-border"/>
       {tool('Daftar poin',List,()=>editor?.chain().focus().toggleBulletList().run(),state?.bullet)}{tool('Daftar nomor',ListOrdered,()=>editor?.chain().focus().toggleOrderedList().run(),state?.ordered)}{tool('Kutipan',Quote,()=>editor?.chain().focus().toggleBlockquote().run(),state?.quote)}
       {tool('Tautan',Link2,()=>{setLink(String(editor?.getAttributes('link')['href']??''));setLinkError('');setLinkOpen(true);},state?.link)}{tool('Hapus tautan',Unlink,()=>editor?.chain().focus().unsetLink().run(),false,!state?.link)}<span className="mx-1 h-5 border-l border-border"/>
       {tool('Rata kiri',AlignLeft,()=>editor?.chain().focus().setTextAlign('left').run(),state?.left)}{tool('Rata tengah',AlignCenter,()=>editor?.chain().focus().setTextAlign('center').run(),state?.center)}{tool('Rata kanan',AlignRight,()=>editor?.chain().focus().setTextAlign('right').run(),state?.right)}{tool('Garis pemisah',Minus,()=>editor?.chain().focus().setHorizontalRule().run())}
     </div>
     <EditorContent editor={editor}/>
   </div>
   <Dialog open={linkOpen} onOpenChange={setLinkOpen}><DialogContent onCloseAutoFocus={e=>{e.preventDefault();editor?.commands.focus();}}><DialogHeader><DialogTitle>Tautan artikel</DialogTitle><DialogDescription>Alamat tujuan</DialogDescription></DialogHeader><label className="text-sm font-medium">URL<Input className="mt-2" value={link} onChange={e=>setLink(e.target.value)} placeholder="https://…" autoFocus/></label>{linkError&&<p role="alert" className="text-sm text-destructive">{linkError}</p>}<Button type="button" onClick={()=>{const valid=safeArticleLink.safeParse(link);if(!valid.success){setLinkError('Gunakan tautan HTTP, HTTPS, atau email.');return;}if(editor?.state.selection.empty&&!editor.isActive('link'))editor?.chain().focus().insertContent({type:'text',text:valid.data,marks:[{type:'link',attrs:{href:valid.data}}]}).unsetLink().run();else editor?.chain().focus().extendMarkRange('link').setLink({href:valid.data}).run();setLinkOpen(false);}}>Simpan tautan</Button></DialogContent></Dialog>
 </section>;
}