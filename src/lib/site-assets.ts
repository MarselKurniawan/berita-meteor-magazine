import logoPointer from '@/assets/berita-meteor-logo.png.asset.json';
import { assetUrl } from './media-url';

export const logo = { ...logoPointer, url: assetUrl(logoPointer.url) };