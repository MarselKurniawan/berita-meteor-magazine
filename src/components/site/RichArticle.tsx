import { Fragment,type ReactNode } from 'react';
import { readRichDocument,legacyDocument,type RichNode } from '@/lib/rich-text';
import { AdSlot } from './AdSlot';

function renderNode(node:RichNode,key:number):ReactNode {
 const children=node.content?.map((n,i)=>renderNode(n,i));
 const align=node.attrs?.textAlign;
 const alignClass=align==='center'?'text-center':align==='right'?'text-right':align==='justify'?'text-justify':'text-left';
 if(node.type==='text') {
   let text:ReactNode=node.text??'';
   for(const mark of node.marks??[]) {
     if(mark.type==='bold')text=<strong>{text}</strong>;
     if(mark.type==='italic')text=<em>{text}</em>;
     if(mark.type==='underline')text=<u>{text}</u>;
     if(mark.type==='strike')text=<s>{text}</s>;
     if(mark.type==='code')text=<code>{text}</code>;
     if(mark.type==='link'&&mark.attrs?.href)text=<a href={mark.attrs.href} target="_blank" rel="noopener noreferrer">{text}</a>;
   }
   return <Fragment key={key}>{text}</Fragment>;
 }
 switch(node.type) {
   case 'paragraph':return <p key={key} className={alignClass}>{children??<br/>}</p>;
   case 'heading':return node.attrs?.level===3?<h3 key={key} className={alignClass}>{children}</h3>:<h2 key={key} className={alignClass}>{children}</h2>;
   case 'bulletList':return <ul key={key}>{children}</ul>;
   case 'orderedList':return <ol key={key} start={node.attrs?.start??1}>{children}</ol>;
   case 'listItem':return <li key={key}>{children}</li>;
   case 'blockquote':return <blockquote key={key}>{children}</blockquote>;
   case 'hardBreak':return <br key={key}/>;
   case 'horizontalRule':return <hr key={key}/>;
   case 'codeBlock':return <pre key={key}><code>{children}</code></pre>;
   default:return <Fragment key={key}>{children}</Fragment>;
 }
}
export function RichArticle({value,body,ads=true}:{value:unknown;body:string[];ads?:boolean}) {
 const doc=readRichDocument(value)??legacyDocument(body);
 return <div className="rich-article">{doc.content?.map((node,i)=><Fragment key={i}>{renderNode(node,i)}{ads&&i===1&&<AdSlot placement="article-body" className="my-8"/>}</Fragment>)}</div>;
}