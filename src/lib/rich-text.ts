import { z } from 'zod';

export const safeArticleLink = z.string().max(2000).refine(v => /^https?:\/\//i.test(v) || /^mailto:[^\s]+$/i.test(v), 'Gunakan tautan HTTP, HTTPS, atau email.');
const attributes = z.object({
 level: z.number().int().min(1).max(3).optional(),
 textAlign: z.enum(['left','center','right','justify']).nullable().optional(),
 start: z.number().int().positive().optional(),
 href: safeArticleLink.optional(),
 target: z.string().nullable().optional(), rel: z.string().nullable().optional(), class: z.string().nullable().optional(),
});
const markSchema = z.object({ type: z.enum(['bold','italic','underline','strike','link','code']), attrs: attributes.optional() });
export type RichNode = {
 type: 'doc'|'paragraph'|'heading'|'text'|'bulletList'|'orderedList'|'listItem'|'blockquote'|'hardBreak'|'horizontalRule'|'codeBlock';
 text?: string | undefined;
 content?: RichNode[] | undefined;
 attrs?: z.infer<typeof attributes> | undefined;
 marks?: z.infer<typeof markSchema>[] | undefined;
};
const nodeSchema: z.ZodType<RichNode> = z.lazy(()=>z.object({
 type:z.enum(['doc','paragraph','heading','text','bulletList','orderedList','listItem','blockquote','hardBreak','horizontalRule','codeBlock']),
 text:z.string().max(100000).optional(), content:z.array(nodeSchema).max(1000).optional(), attrs:attributes.optional(), marks:z.array(markSchema).max(10).optional(),
}));
export const richDocumentSchema = nodeSchema.refine(n => n.type === 'doc', 'Dokumen artikel tidak valid.').refine(n=>JSON.stringify(n).length<=500000,'Artikel terlalu panjang.');
export function readRichDocument(value: unknown): RichNode | null {
 const result=richDocumentSchema.safeParse(value);return result.success ? result.data : null;
}
export function legacyDocument(body: string[]): RichNode {
 return { type:'doc', content:body.map(text=>({type:'paragraph',...(text?{content:[{type:'text',text}]}:{})})) };
}