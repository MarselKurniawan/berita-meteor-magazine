import { Link } from "@tanstack/react-router";
import logo from "@/assets/berita-meteor-logo.png.asset.json";
import { categories } from "@/lib/news";
import { useSiteContent } from "@/lib/cms";
import { useBrandSocials } from "./SocialIcons";

export function Footer() {
  const brandSocials = useBrandSocials();
  const { settings } = useSiteContent();
  return (
    <footer className="mt-20 bg-foreground text-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="inline-block rounded-md bg-background p-3"><img src={logo.url} alt="Berita Meteor" className="h-12 w-auto" loading="lazy" /></div>
          <p className="mt-4 max-w-sm text-sm opacity-70">Berita Meteor — portal berita independen yang tajam, cepat, dan terpercaya dari Jawa Tengah untuk Indonesia.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {brandSocials.map(({ name, href, Icon }) => (
              <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name} className="grid h-10 w-10 place-items-center rounded-full border border-background/20 hover:border-primary hover:bg-primary"><Icon className="h-4 w-4" /></a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-display text-lg font-bold">Rubrik</h4>
          <ul className="mt-3 space-y-2 text-sm opacity-80">
            {categories.map((c) => <li key={c.slug}><Link to="/kategori/$slug" params={{ slug: c.slug }} className="hover:text-primary">{c.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <h4 className="font-display text-lg font-bold">Redaksi</h4>
          <ul className="mt-3 space-y-2 text-sm opacity-80">
            <li><a href={`mailto:${settings.contactEmail}`} className="hover:text-primary">{settings.contactEmail}</a></li>
            <li><a href={`mailto:${settings.contactEmail}?subject=Pasang%20Iklan`} className="hover:text-primary">Pasang Iklan</a></li>
            <li><Link to="/shorts" className="hover:text-primary">Meteor Shorts</Link></li>
            <li><Link to="/admin" className="hover:text-primary">Ruang Redaksi ↗</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-background/10 py-5 text-center text-xs opacity-60">© 2026 Berita Meteor. Hak cipta dilindungi.</div>
    </footer>
  );
}
