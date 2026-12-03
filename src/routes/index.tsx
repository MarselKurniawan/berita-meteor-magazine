import { createFileRoute, Link } from "@tanstack/react-router";
import { Play, ArrowUpRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { AdSlot } from "@/components/site/AdSlot";
import { ArticleCard } from "@/components/site/ArticleCard";
import { ArticleCover } from "@/components/site/ArticleCover";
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
      <main>
        <section className="relative bg-cover-scrim">
          <Link to="/artikel/$slug" params={{ slug: lead.slug }} className="group relative block min-h-[510px] sm:min-h-[520px]">
            <ArticleCover article={lead} priority className="absolute inset-0 size-full object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-cover-scrim via-cover-scrim/35 to-transparent" />
            <div className="relative mx-auto flex min-h-[510px] max-w-7xl flex-col justify-between px-5 py-8 text-cover-foreground sm:min-h-[520px] sm:px-8 sm:py-10">
              <div className="flex items-center justify-between gap-4 text-xs font-semibold uppercase"><span className="flex items-center gap-2"><span className="size-2 bg-primary"/>Sorotan Meteor</span><span>{catName(lead.category)} / 01</span></div>
              <div className="mt-16 max-w-4xl"><h1 className="font-display text-3xl font-bold leading-tight sm:text-5xl">{lead.title}</h1><p className="mt-4 hidden max-w-2xl text-base opacity-85 sm:block">{lead.excerpt}</p><div className="mt-6 flex items-center justify-between gap-4 border-t border-cover-foreground/25 pt-4"><p className="text-xs opacity-80">{lead.author} · {lead.date}</p><ArrowUpRight className="size-6 shrink-0 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"/></div></div>
            </div>
          </Link>
        </section>
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <section className="grid gap-6 border-b border-border py-8 md:grid-cols-3">{side.map((a,i)=><div key={a.slug} className="relative pl-6"><span className="absolute left-0 top-0 text-[10px] font-semibold text-muted-foreground">0{i+2}</span><ArticleCard a={a} variant="compact"/></div>)}</section>
        <AdSlot placement="home-top" className="mt-8" />

        <section className="mt-16">
          <div className="flex items-end justify-between border-b-2 border-foreground pb-3">
            <h2 className="font-display text-3xl font-bold">Meteor <span className="text-primary">Shorts</span><span className="ml-2 inline-block size-2 bg-primary"/></h2>
            <Link to="/shorts" className="text-sm font-semibold text-primary hover:underline">Tonton semua →</Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {shorts.map((s) => (
              <Link key={s.id} to="/shorts" hash={s.id} className="group relative block aspect-[9/16] overflow-hidden">
                <img src={s.poster} alt={s.caption} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-linear-to-t from-cover-scrim/90 to-transparent" />
                <Play className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary p-3 text-primary-foreground" />
                <p className="absolute inset-x-0 bottom-0 p-4 text-sm font-semibold text-cover-foreground">{s.caption}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div>
            <h2 className="border-b border-foreground pb-4 font-display text-3xl font-bold">Berita Terkini <span className="align-top text-xs text-primary">/{articles.length}</span></h2>
            <div className="mt-6 grid gap-8 sm:grid-cols-2">
              {rest.slice(3).map((a) => <ArticleCard key={a.slug} a={a} />)}
            </div>
            <AdSlot placement="home-feed" className="mt-10" />
          </div>
          <aside className="space-y-8">
            <div>
              <h2 className="flex items-center gap-2 border-b border-foreground pb-4 font-display text-2xl font-bold">Pilihan Redaksi <ArrowUpRight className="ml-auto size-5 text-primary"/></h2>
              <ol className="mt-4 space-y-5">
                {trending.map((a, i) => (
                  <li key={a.slug} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3">
                    <span className="font-display text-4xl font-black text-primary/30">{i + 1}</span>
                    <ArticleCard a={a} variant="compact" />
                  </li>
                ))}
              </ol>
            </div>
            <AdSlot placement="home-side" />
            <AdSlot placement="home-tall" className="hidden lg:block" />
          </aside>
        </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
