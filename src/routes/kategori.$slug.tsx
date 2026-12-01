import { createFileRoute, notFound } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { AdSlot } from "@/components/site/AdSlot";
import { ArticleCard } from "@/components/site/ArticleCard";
import { articles, categories } from "@/lib/news";

export const Route = createFileRoute("/kategori/$slug")({
  loader: ({ params }) => {
    const cat = categories.find((c) => c.slug === params.slug);
    if (!cat) throw notFound();
    return { name: cat.name, list: articles.filter((a) => a.category === cat.slug) };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.name ?? "Rubrik"} — Berita Meteor` },
      { name: "description", content: `Kumpulan berita ${loaderData?.name ?? ""} terbaru dari Berita Meteor.` },
      { property: "og:title", content: `${loaderData?.name ?? "Rubrik"} — Berita Meteor` },
      { property: "og:description", content: "Berita terbaru dari Berita Meteor." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CategoryPage,
  notFoundComponent: () => <div className="p-20 text-center">Rubrik tidak ditemukan.</div>,
  errorComponent: () => <div className="p-20 text-center">Gagal memuat rubrik.</div>,
});

function CategoryPage() {
  const { name, list } = Route.useLoaderData();
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-7xl px-4">
        <AdSlot className="mt-6" />
        <h1 className="mt-10 border-b-4 border-primary pb-4 font-display text-5xl font-black">{name}</h1>
        {list.length === 0 ? (
          <p className="mt-10 text-muted-foreground">Belum ada berita di rubrik ini.</p>
        ) : (
          <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">{list.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
        )}
      </main>
      <Footer />
    </div>
  );
}
