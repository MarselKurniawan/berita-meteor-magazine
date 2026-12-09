/** Only Lovable asset paths are pinned; uploads keep their private storage references. */
export function assetUrl(value: string): string {
  const path = value.startsWith('__l5e/assets-v1/') ? `/${value}` : value;
  return path.startsWith('/__l5e/assets-v1/')
    ? `https://meteor-briefs-and-reels.lovable.app${path}`
    : value;
}