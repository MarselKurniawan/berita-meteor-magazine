import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, Search, X, PlaySquare } from "lucide-react";
import logo from "@/assets/berita-meteor-logo.png.asset.json";
import { categories } from "@/lib/news";
import { useBrandSocials } from "./SocialIcons";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import { useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useSiteContent } from "@/lib/cms";

export function Header() {
  const brandSocials = useBrandSocials();
  const { settings } = useSiteContent();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const today = new Date().toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric",timeZone:"Asia/Jakarta"});
  return (
    <header className="border-b border-border bg-background">
      <div className="bg-foreground text-background">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-xs">
          <span className="truncate">{today}</span>
          <div className="flex items-center gap-3">
            <a href={`mailto:${settings.contactEmail}`} className="hidden hover:text-primary sm:inline">{settings.contactEmail}</a>
            {brandSocials.map(({ name, href, Icon }) => (
              <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name} className="hover:text-primary"><Icon className="h-3.5 w-3.5" /></a>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-6">
        <Button variant="ghost" size="icon" onClick={() => setOpen(!open)} className="lg:hidden" aria-label="Menu">{open ? <X /> : <Menu />}</Button>
        <Link to="/" className="min-w-0" aria-label="Berita Meteor beranda">
          <img src={logo.url} alt="Berita Meteor" className="h-10 max-w-full w-auto sm:h-16" fetchPriority="high" />
        </Link>
        <div className="flex items-center gap-2">
          {user && <Button variant="ghost" size="icon" aria-label="Keluar" title="Keluar" onClick={async()=>{await queryClient.cancelQueries();queryClient.clear();await supabase.auth.signOut();navigate({to:"/auth",replace:true});}}><X className="h-4 w-4"/></Button>}
          <Button variant="ghost" asChild className="hidden sm:inline-flex"><Link to={user?"/admin":"/auth"}>{user?"Redaksi":"Masuk"}</Link></Button>
          <label className="hidden items-center gap-2 rounded-md border border-border px-4 py-2 text-sm xl:flex">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input placeholder="Cari berita..." className="w-40 bg-transparent outline-hidden" />
          </label>
          <Link to="/shorts" className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
            <PlaySquare className="h-4 w-4" /> <span className="hidden sm:inline">Shorts</span>
          </Link>
        </div>
      </div>
      <nav className={`${open ? "block" : "hidden"} border-t border-border lg:block`}>
        <ul className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-2 text-sm font-semibold lg:flex-row lg:gap-6">
          <li><Link to="/" className="block py-2 hover:text-primary" activeProps={{ className: "text-primary" }} activeOptions={{ exact: true }}>Beranda</Link></li>
          {categories.map((c) => (
            <li key={c.slug}><Link to="/kategori/$slug" params={{ slug: c.slug }} className="block py-2 hover:text-primary" activeProps={{ className: "text-primary" }}>{c.name}</Link></li>
          ))}
          <li><Link to="/shorts" className="block py-2 text-primary">▶ Meteor Shorts</Link></li>
        </ul>
      </nav>
    </header>
  );
}
