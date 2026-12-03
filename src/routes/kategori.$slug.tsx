import { createFileRoute, notFound } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { AdSlot } from "@/components/site/AdSlot";
import { ArticleCard } from "@/components/site/ArticleCard";
import { categories } from "@/lib/news";
import { publicContentQuery } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/kategori/$slug")({
  loader: async ({ params, context }) => {
    const cat = categories.find((c) => c.slug === params.slug);
    if (!cat) throw notFound();
    const content = await context.queryClient.ensureQueryData(publicContentQuery);
    return { name: cat.name, slug: cat.slug, siteName: content.settings.siteName, list: content.articles.filter((a) => a.category === cat.slug) };
  },
  head: ({ loaderData, params }) => pageMeta(`${loaderData?.name ?? "Rubrik"} — ${loaderData?.siteName ?? "Berita Meteor"}`, `Kumpulan berita ${loaderData?.name ?? ""} terbaru dari ${loaderData?.siteName ?? "Berita Meteor"}.`, `/kategori/${params.slug}`),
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
        <AdSlot placement="category-top" className="mt-6" />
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
