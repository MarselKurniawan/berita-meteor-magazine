import { createFileRoute, Link } from "@tanstack/react-router";
import { Play, Flame } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { AdSlot } from "@/components/site/AdSlot";
import { ArticleCard } from "@/components/site/ArticleCard";
import { catName } from "@/lib/news";
import { publicContentQuery, useSiteContent } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(publicContentQuery),
  head: ({ loaderData }) => pageMeta(loaderData?.settings.seoTitle ?? "Berita Meteor — Berita Terkini", loaderData?.settings.seoDescription ?? "Berita terkini dari Berita Meteor.", "/", loaderData?.articles[0]?.image),
  component: Index,
});

function Index() {
  const { articles, shorts } = useSiteContent();
  const trending = articles.slice(0, 5);
  const [lead, ...rest] = articles;
  if (!lead) return <div><Header /><main className="mx-auto max-w-7xl px-4 py-16"><h1 className="text-3xl font-bold">Berita Meteor</h1><p className="mt-5 text-muted-foreground">Belum ada berita yang diterbitkan.</p></main><Footer /></div>;
  const side = rest.slice(0, 3);
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="border-b border-border bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl items-center gap-4 overflow-hidden px-4 py-2 text-sm">
          <span className="shrink-0 rounded-sm bg-primary-foreground px-2 py-0.5 text-xs font-black uppercase text-primary">Breaking</span>
          <div className="min-w-0 overflow-hidden"><div className="animate-ticker whitespace-nowrap">{[...articles, ...articles].map((a, i) => <span key={i} className="mx-6">● {a.title}</span>)}</div></div>
        </div>
      </div>
      <main className="mx-auto max-w-7xl px-4">
        <AdSlot className="mt-6" />

        <section className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <Link to="/artikel/$slug" params={{ slug: lead.slug }} className="group relative block min-h-[480px] overflow-hidden rounded-md">
            <img src={lead.image} alt={lead.title} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-linear-to-t from-foreground via-foreground/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-background sm:p-10">
              <span className="rounded-sm bg-primary px-2 py-1 text-xs font-bold uppercase tracking-widest text-primary-foreground">{catName(lead.category)}</span>
              <h1 className="mt-4 font-display text-3xl font-black leading-tight sm:text-4xl">{lead.title}</h1>
              <p className="mt-3 hidden max-w-2xl opacity-85 sm:block">{lead.excerpt}</p>
              <p className="mt-3 text-xs opacity-75">{lead.author} · {lead.date}</p>
            </div>
          </Link>
          <div className="flex flex-col gap-6">
            {side.map((a) => <ArticleCard key={a.slug} a={a} variant="row" />)}
          </div>
        </section>

        <section className="mt-16">
          <div className="flex items-end justify-between border-b-2 border-foreground pb-3">
            <h2 className="font-display text-3xl font-black">Meteor <span className="text-primary">Shorts</span></h2>
            <Link to="/shorts" className="text-sm font-semibold text-primary hover:underline">Tonton semua →</Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {shorts.map((s) => (
              <Link key={s.id} to="/shorts" hash={s.id} className="group relative block aspect-[9/16] overflow-hidden rounded-md">
                <img src={s.poster} alt={s.caption} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-linear-to-t from-foreground/90 to-transparent" />
                <Play className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary p-3 text-primary-foreground" />
                <p className="absolute inset-x-0 bottom-0 p-3 text-sm font-semibold text-background">{s.caption}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div>
            <h2 className="border-b-2 border-foreground pb-3 font-display text-3xl font-black">Berita Terkini</h2>
            <div className="mt-6 grid gap-8 sm:grid-cols-2">
              {rest.slice(3).map((a) => <ArticleCard key={a.slug} a={a} />)}
            </div>
            <AdSlot className="mt-10" />
          </div>
          <aside className="space-y-8">
            <div>
              <h2 className="flex items-center gap-2 border-b-2 border-foreground pb-3 font-display text-2xl font-black"><Flame className="h-5 w-5 text-primary" /> Terpopuler</h2>
              <ol className="mt-4 space-y-5">
                {trending.map((a, i) => (
                  <li key={a.slug} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3">
                    <span className="font-display text-4xl font-black text-primary/30">{i + 1}</span>
                    <ArticleCard a={a} variant="compact" />
                  </li>
                ))}
              </ol>
            </div>
            <AdSlot size="rectangle" />
            <AdSlot size="skyscraper" className="hidden lg:flex" />
          </aside>
        </section>
      </main>
      <Footer />
    </div>
  );
}
