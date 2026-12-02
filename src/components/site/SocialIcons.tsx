import type { SVGProps } from "react";
import { AtSign, Globe } from "lucide-react";
import { useSiteContent } from "@/lib/cms";
type P = SVGProps<SVGSVGElement>;
const S = (d: string) => (p: P) => (<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}><path d={d} /></svg>);
export const FacebookIcon = S("M14 9h3V5h-3c-2.8 0-4 1.7-4 4v2H7v4h3v9h4v-9h3l1-4h-4V9.5c0-.3.2-.5.5-.5z");
export const XIcon = S("M17.8 3h3.1l-6.8 7.8 8 10.2h-6.3l-4.9-6.4L5.3 21H2.2l7.3-8.3L1.8 3h6.4l4.4 5.9zm-1.1 16.2h1.7L7.4 4.7H5.5z");
export const InstagramIcon = S("M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM12 2c-2.7 0-3 0-4.1.1C4.2 2.3 2.3 4.2 2.1 7.9 2 9 2 9.3 2 12s0 3 .1 4.1c.2 3.7 2.1 5.6 5.8 5.8 1.1.1 1.4.1 4.1.1s3 0 4.1-.1c3.7-.2 5.6-2.1 5.8-5.8.1-1.1.1-1.4.1-4.1s0-3-.1-4.1c-.2-3.7-2.1-5.6-5.8-5.8C15 2 14.7 2 12 2zm0 1.8c2.7 0 3 0 4 .1 2.7.1 3.9 1.4 4.1 4.1.1 1 .1 1.3.1 4s0 3-.1 4c-.1 2.7-1.4 3.9-4.1 4.1-1 .1-1.3.1-4 .1s-3 0-4-.1C5.3 20 4.1 18.7 3.9 16c-.1-1-.1-1.3-.1-4s0-3 .1-4C4 5.3 5.3 4 8 3.9c1-.1 1.3-.1 4-.1z");
export const YoutubeIcon = S("M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15V9l5.8 3z");
export const TiktokIcon = S("M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.3v13.2a2.8 2.8 0 1 1-2-2.7V10.2a6.1 6.1 0 1 0 5.3 6V9.5a7.6 7.6 0 0 0 4.4 1.4V7.6a4.3 4.3 0 0 1-3.3-1.8z");
export const WhatsappIcon = S("M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.2c-.2.2-.3.2-.6.1a8 8 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 1.9.8 2.6.9 3.6.7.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4l-.8-.5zM12 2a10 10 0 0 0-8.6 15l-1.4 5 5.2-1.4A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2z");
export const LinkedinIcon = S("M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.6V9h3.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z");
export const TelegramIcon = S("M9.8 15.3 9.4 19c.5 0 .8-.2 1-.5l2.5-2.4 5.2 3.8c1 .5 1.6.3 1.9-.9l3.4-16c.3-1.4-.5-2-1.5-1.6L1.9 9c-1.4.5-1.4 1.3-.2 1.7l5.2 1.6L19 4.7c.6-.4 1.1-.2.7.2z");

export const brandSocials = [
  { name: "Instagram", href: "https://instagram.com/beritameteor", Icon: InstagramIcon },
  { name: "TikTok", href: "https://tiktok.com/@beritameteor", Icon: TiktokIcon },
  { name: "YouTube", href: "https://youtube.com/@beritameteor", Icon: YoutubeIcon },
  { name: "Facebook", href: "https://facebook.com/beritameteor", Icon: FacebookIcon },
  { name: "X", href: "https://x.com/beritameteor", Icon: XIcon },
];

export function useBrandSocials() {
  const { settings } = useSiteContent();
  const icons: Record<string, (p: P) => React.ReactNode> = {instagram: InstagramIcon, tiktok:TiktokIcon, youtube:YoutubeIcon, facebook:FacebookIcon, x:XIcon, twitter:XIcon, threads:AtSign, whatsapp:WhatsappIcon, telegram:TelegramIcon, linkedin:LinkedinIcon};
  return settings.socials.filter(s => s.enabled).map(s => ({...s, Icon: icons[s.name.toLowerCase()] ?? Globe}));
}

export function ShareBar({ url, title, vertical }: { url: string; title: string; vertical?: boolean }) {
  const socials = useBrandSocials();
  const u = encodeURIComponent(url), t = encodeURIComponent(title);
  const items = [
    { name: "WhatsApp", href: `https://wa.me/?text=${t}%20${u}`, Icon: WhatsappIcon },
    { name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}`, Icon: FacebookIcon },
    { name: "X", href: `https://x.com/intent/tweet?url=${u}&text=${t}`, Icon: XIcon },
    { name: "Telegram", href: `https://t.me/share/url?url=${u}&text=${t}`, Icon: TelegramIcon },
    { name: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, Icon: LinkedinIcon },
    ...socials.filter(s => !["facebook","x","twitter","telegram","whatsapp","linkedin"].includes(s.name.toLowerCase())),
  ];
  return (
    <div className={vertical ? "flex flex-col gap-2" : "flex flex-wrap gap-2"}>
      {items.map(({ name, href, Icon }) => (
        <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={`Bagikan ke ${name}`}
          className="grid h-10 w-10 place-items-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground">
          <Icon className="h-4 w-4" />
        </a>
      ))}
    </div>
  );
}
