import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { AdSlot } from "@/components/site/AdSlot";
import { ArticleCard } from "@/components/site/ArticleCard";
import { ArticleCover } from "@/components/site/ArticleCover";
import { ShareBar } from "@/components/site/SocialIcons";
import { catName } from "@/lib/news";
import { publicContentQuery, useSiteContent } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";
import { RichArticle } from '@/components/site/RichArticle';
import { ArticleComments } from '@/components/site/ArticleComments';
import { articleCommentsQuery } from '@/lib/comments';

export const Route = createFileRoute("/artikel/$slug")({
  loader: async ({ params, context }) => {
    const content = await context.queryClient.ensureQueryData(publicContentQuery);
    const a = content.articles.find((x) => x.slug === params.slug);
    if (!a) throw notFound();
    await context.queryClient.fetchQuery({...articleCommentsQuery(a.slug),staleTime:0});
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
        <article className="mx-auto mt-10 max-w-5xl sm:mt-14">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase"><Link to="/" className="text-muted-foreground">Meteor</Link><span className="text-muted-foreground">/</span><Link to="/kategori/$slug" params={{ slug: a.category }} className="text-primary">{catName(a.category)}</Link></div>
          <h1 className="mt-5 max-w-4xl font-display text-3xl font-bold leading-tight sm:text-5xl">{a.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">{a.excerpt}</p>
          <div className="mt-8 flex flex-col gap-4 border-t border-border py-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3"><span className="grid size-10 shrink-0 place-items-center bg-primary text-sm font-bold text-primary-foreground">M</span><p className="text-xs leading-relaxed"><b className="block text-sm">{a.author}</b>{a.date} · {a.readMin} menit baca</p></div>
            <ShareBar url={url} title={a.title} />
          </div>
        </article>
        <ArticleCover article={a} priority controls className="mx-auto mt-3 aspect-[16/9] w-full max-w-5xl bg-muted object-cover" />
        <AdSlot placement="article-top" className="mx-auto mt-8 max-w-5xl" />
        <div className="mx-auto mt-10 grid max-w-5xl gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="space-y-6 text-lg leading-relaxed">
            <RichArticle value={a.body_rich} body={a.body}/>
            <div className="border-y border-border py-6">
              <p className="font-display text-lg font-bold">Bagikan berita ini</p>
              <div className="h-4"/>
              <ShareBar url={url} title={a.title} />
            </div>
            <ArticleComments key={a.slug} slug={a.slug}/>
          </div>
          <aside className="space-y-8"><div className="border-t border-foreground pt-4"><h2 className="mb-6 text-lg font-semibold">Pilihan Redaksi</h2><div className="space-y-5">{related.map(r=><ArticleCard key={r.slug} a={r} variant="compact"/>)}</div></div><AdSlot placement="article-side" /><AdSlot placement="article-tall" className="hidden lg:block" /></aside>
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
