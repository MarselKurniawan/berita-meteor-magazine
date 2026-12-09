import { describe,it,expect } from 'vitest';
import { assertAdmin,articleSchema,settingsSchema } from '@/lib/cms-schema';
import { adSchema, applyAdToAll, selectAds, adPlacements } from '@/lib/ad-config';
import { partnerWhatsApp,DEFAULT_PARTNER_PHONE } from '@/lib/partner';
import { richDocumentSchema,legacyDocument } from '@/lib/rich-text';
import { commentSchema } from '@/lib/comments-schema';
import { assetUrl } from '@/lib/media-url';
import { logo } from '@/lib/site-assets';
describe('Editorial access',()=>{it('rejects non-admin publication access',()=>{expect(()=>assertAdmin(false)).toThrow('Akses hanya untuk admin.');});it('allows admin publication access',()=>{expect(()=>assertAdmin(true)).not.toThrow();});});
describe('Editorial data',()=>{it('does not allow unknown publication states',()=>{expect(articleSchema.shape.status.safeParse('hidden').success).toBe(false);expect(articleSchema.shape.status.safeParse('draft').success).toBe(true);expect(articleSchema.shape.status.safeParse('published').success).toBe(true);});it('supports Threads as a selectable social platform',()=>{const schema=settingsSchema.shape.socials;const result=schema.parse([{name:'Threads',href:'https://www.threads.net/@beritameteor',enabled:true}]);expect(result[0]?.name).toBe('Threads');expect(result[0]?.enabled).toBe(true);});it('rejects unsafe social links',()=>{expect(settingsSchema.shape.socials.safeParse([{name:'Threads',href:'javascript:alert(1)',enabled:true}]).success).toBe(false);});});

it('accepts persisted publication dates with timezone offsets',()=>{expect(articleSchema.shape.published_at.parse('2026-12-02T07:00:00+00:00')).toBe('2026-12-02T07:00:00+00:00');});

describe('Independent advertising',()=>{
 const first=adSchema.parse({id:'a',placement:'home-top',enabled:true,brand:'Brand A',headline:'A',description:'',cta:'Lihat',href:'https://example.com',image:'https://example.com/banner.jpg',template:'image'});
 const second=adSchema.parse({...first,id:'b',placement:'article-top',brand:'Brand B',template:'minimal'});
 it('keeps each banner independent by default',()=>{const ads=[first,second];expect(selectAds(ads,'home-top').map(a=>a.brand)).toEqual(['Brand A']);expect(selectAds(ads,'article-top').map(a=>a.brand)).toEqual(['Brand B']);});
 it('supports more than one ad in the same position',()=>{expect(selectAds([first,{...first,id:'c'},second],'home-top').map(a=>a.id)).toEqual(['a','c']);});
 it('applies one design to every position only with the explicit action',()=>{const result=applyAdToAll([first,second],first);expect(result.length).toBe(9);expect(new Set(result.map(a=>a.id)).size).toBe(9);expect(result.every(a=>a.brand==='Brand A'&&a.template==='image')).toBe(true);expect(adPlacements.every(p=>result.some(a=>a.placement===p.id))).toBe(true);expect(second.brand).toBe('Brand B');});
 it('does not display inactive campaigns',()=>{expect(selectAds([{...first,enabled:false}],'home-top')).toEqual([]);});
 it('supports full-image and three customizable modern templates',()=>{for(const template of ['image','editorial','spotlight','minimal'])expect(adSchema.parse({...first,template}).template).toBe(template);});
});
it('accepts a video news cover independently of its poster',()=>{expect(articleSchema.shape.cover_video.parse('media:cover.mp4')).toBe('media:cover.mp4');expect(articleSchema.shape.image.parse('')).toBe('');expect(articleSchema.shape.cover_video.safeParse('javascript:alert(1)').success).toBe(false);});

it('uses the requested WhatsApp number for partner enquiries',()=>{expect(DEFAULT_PARTNER_PHONE).toBe('085117688118');expect(new URL(partnerWhatsApp(DEFAULT_PARTNER_PHONE)).pathname).toBe('/6285117688118');expect(new URL(partnerWhatsApp('081234567890')).pathname).toBe('/6281234567890');});
it('keeps regular ad destinations independent of the partner contact',()=>{expect(adSchema.parse({id:'a',placement:'home-top',enabled:true,brand:'A',headline:'',description:'',cta:'Lihat',href:'https://example.com',image:'',template:'minimal'}).usePartnerContact).toBe(false);});
it('preserves structured article formatting and existing paragraphs',()=>{const doc=richDocumentSchema.parse({type:'doc',content:[{type:'heading',attrs:{level:2},content:[{type:'text',text:'Liputan'}]},{type:'paragraph',content:[{type:'text',text:'Berita',marks:[{type:'bold'}]}]}]});expect(doc.content?.[0]?.attrs?.level).toBe(2);expect(doc.content?.[1]?.content?.[0]?.marks?.[0]?.type).toBe('bold');expect(legacyDocument(['Teks lama']).content?.[0]?.content?.[0]?.text).toBe('Teks lama');});
it('rejects unsafe rich article links and script nodes',()=>{expect(richDocumentSchema.safeParse({type:'doc',content:[{type:'script',text:'alert(1)'}]}).success).toBe(false);expect(richDocumentSchema.safeParse({type:'doc',content:[{type:'text',text:'klik',marks:[{type:'link',attrs:{href:'javascript:alert(1)'}}]}]}).success).toBe(false);});
it('accepts reader comments as plain text without needing an account',()=>{expect(commentSchema.parse({article_slug:'berita-meteor',author_name:' Pembaca ',body:' Komentar pembaca ' })).toEqual({article_slug:'berita-meteor',author_name:'Pembaca',body:'Komentar pembaca'});expect(commentSchema.safeParse({article_slug:'berita-meteor',author_name:' ',body:' '}).success).toBe(false);});

describe('Asset host', () => {
 it('uses the requested absolute logo URL on every deployment', () => {
   expect(logo.url).toBe('https://meteor-briefs-and-reels.lovable.app/__l5e/assets-v1/e0fef326-94d7-4f38-8dac-dc905053e6fc/berita-meteor-logo.png');
   expect(assetUrl('__l5e/assets-v1/photo/foto.jpg')).toBe('https://meteor-briefs-and-reels.lovable.app/__l5e/assets-v1/photo/foto.jpg');
   expect(articleSchema.shape.image.parse('/__l5e/assets-v1/photo/foto.jpg')).toBe('https://meteor-briefs-and-reels.lovable.app/__l5e/assets-v1/photo/foto.jpg');
 });
 it('never prefixes private storage references or existing HTTPS URLs', () => {
   expect(assetUrl('media:private/photo.jpg')).toBe('media:private/photo.jpg');
   expect(assetUrl('https://example.com/photo.jpg')).toBe('https://example.com/photo.jpg');
 });
});
it('preserves custom campaign settings per banner and through explicit apply-all', () => {
 const a=adSchema.parse({id:'custom',placement:'home-top',enabled:true,brand:'A',headline:'A',description:'',cta:'Lihat',href:'https://example.com',image:'',template:'minimal',palette:'forest',align:'center',density:'large',border:'rounded',ctaStyle:'solid',imageOpacity:60,clickWhole:true});
 const b=adSchema.parse({...a,id:'other',placement:'article-top',palette:'gold'});
 expect(selectAds([a,b],'article-top')[0]?.palette).toBe('gold');
 const result=applyAdToAll([a,b],a);
 expect(result.every(ad=>ad.palette==='forest'&&ad.align==='center'&&ad.density==='large'&&ad.imageOpacity===60&&ad.clickWhole)).toBe(true);
 expect(b.palette).toBe('gold');
});
it('rejects unsafe embedded URLs and invalid opacity', () => {
 expect(adSchema.shape.embedUrl.safeParse('javascript:alert(1)').success).toBe(false);
 expect(adSchema.shape.embedUrl.parse('https://example.com/creative')).toBe('https://example.com/creative');
 expect(adSchema.shape.imageOpacity.safeParse(101).success).toBe(false);
});
