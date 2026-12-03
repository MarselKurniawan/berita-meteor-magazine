import { describe,it,expect } from 'vitest';
import { assertAdmin,articleSchema,settingsSchema } from '@/lib/cms-schema';
import { adSchema, applyAdToAll, selectAds, adPlacements } from '@/lib/ad-config';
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
