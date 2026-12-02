import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { AdSlot } from "@/components/site/AdSlot";
import { ArticleCard } from "@/components/site/ArticleCard";
import { ShareBar } from "@/components/site/SocialIcons";
import { catName } from "@/lib/news";
import { publicContentQuery, useSiteContent } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/artikel/$slug")({
  loader: async ({ params, context }) => {
    const content = await context.queryClient.ensureQueryData(publicContentQuery);
    const a = content.articles.find((x) => x.slug === params.slug);
    if (!a) throw notFound();
    return { a, settings: content.settings };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return pageMeta("Berita tidak ditemukan — Berita Meteor", "Berita tidak tersedia.", "/artikel");
    const { a, settings } = loaderData;
    return { ...pageMeta(a.seo_title || `${a.title} — ${settings.siteName}`, a.seo_description || a.excerpt, `/artikel/${a.slug}`, a.image, "article"), scripts: [{type:"application/ld+json",children:JSON.stringify({"@context":"https://schema.org","@type":"NewsArticle",headline:a.title,description:a.excerpt,datePublished:a.published_at,author:{"@type":"Person",name:a.author},publisher:{"@type":"Organization",name:settings.siteName},...(a.image.startsWith("https://")?{image:[a.image]}:{})})}] };
  },
  component: ArticlePage,
  notFoundComponent: () => (<div className="p-20 text-center"><h1 className="font-display text-3xl font-bold">Berita tidak ditemukan</h1><Link to="/" className="mt-4 inline-block text-primary">Kembali ke beranda</Link></div>),
  errorComponent: () => <div className="p-20 text-center">Gagal memuat berita.</div>,
});

function ArticlePage() {
  const { a } = Route.useLoaderData();
  const { articles } = useSiteContent();
  const url = typeof window === "undefined" ? `/artikel/${a.slug}` : window.location.href;
  const related = articles.filter((x) => x.slug !== a.slug).slice(0, 3);
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-7xl px-4">
        <AdSlot className="mt-6" />
        <article className="mx-auto mt-10 max-w-3xl">
          <Link to="/kategori/$slug" params={{ slug: a.category }} className="text-xs font-bold uppercase tracking-widest text-primary">{catName(a.category)}</Link>
          <h1 className="mt-3 font-display text-4xl font-black leading-tight sm:text-5xl">{a.title}</h1>
          <p className="mt-4 text-lg text-muted-foreground">{a.excerpt}</p>
          <div className="mt-6 flex flex-col gap-4 border-y border-border py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm"><b>{a.author}</b> · {a.date} · {a.readMin} menit baca</p>
            <ShareBar url={url} title={a.title} />
          </div>
        </article>
        <img src={a.image} alt={a.title} fetchPriority="high" className="mx-auto mt-8 aspect-[16/9] w-full max-w-5xl rounded-md object-cover" />
        <div className="mx-auto mt-10 grid max-w-5xl gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="space-y-6 text-lg leading-relaxed">
            {a.body.map((p, i) => (
              <div key={i}>
                <p className={i === 0 ? "first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-6xl first-letter:font-black first-letter:text-primary" : ""}>{p}</p>
                {i === 1 && <AdSlot size="rectangle" className="my-8" />}
              </div>
            ))}
            <div className="rounded-md border border-border bg-secondary p-6">
              <p className="font-display text-lg font-bold">Bagikan berita ini</p>
              <p className="mb-4 text-sm text-muted-foreground">Ikuti dan bagikan lewat media sosial favoritmu.</p>
              <ShareBar url={url} title={a.title} />
            </div>
          </div>
          <aside className="space-y-6"><AdSlot size="rectangle" /><AdSlot size="skyscraper" className="hidden lg:flex" /></aside>
        </div>
        <section className="mt-16">
          <h2 className="border-b-2 border-foreground pb-3 font-display text-3xl font-black">Baca Juga</h2>
          <div className="mt-6 grid gap-8 md:grid-cols-3">{related.map((r) => <ArticleCard key={r.slug} a={r} />)}</div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
