export function pageMeta(title:string, description:string, path:string, image?:string, type='website') {
 return {meta:[{title},{name:'description',content:description},{property:'og:title',content:title},{property:'og:description',content:description},{property:'og:type',content:type},{property:'og:url',content:path},{name:'twitter:card',content:'summary_large_image'},...(image?.startsWith('https://') ? [{property:'og:image',content:image},{name:'twitter:image',content:image}]:[])],links:[{rel:'canonical',href:path}]};
}
