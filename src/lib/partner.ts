import { z } from 'zod';
export const partnerPhoneSchema=z.string().trim().regex(/^(?:0|62|\+62)[0-9]{8,13}$/,'Gunakan nomor WhatsApp Indonesia, contoh 085117688118.');
export const DEFAULT_PARTNER_PHONE='085117688118';
export function partnerWhatsApp(phone:string) {
 const valid=partnerPhoneSchema.parse(phone);
 const digits=valid.replace(/^\+/, '').replace(/^0/,'62');
 return `https://wa.me/${digits}?text=${encodeURIComponent('Halo Berita Meteor, saya ingin menjadi partner iklan.')}`;
}