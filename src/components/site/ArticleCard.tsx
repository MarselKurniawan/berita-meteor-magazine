import { Link } from "@tanstack/react-router";
import { catName, type Article } from "@/lib/news";

export function ArticleCard({ a, variant = "default" }: { a: Article; variant?: "default" | "row" | "compact" }) {
  if (variant === "compact")
    return (
      <Link to="/artikel/$slug" params={{ slug: a.slug }} className="group block">
        <span className="text-[11px] font-bold uppercase tracking-widest text-primary">{catName(a.category)}</span>
        <h3 className="mt-1 font-display text-base font-bold leading-snug group-hover:text-primary">{a.title}</h3>
        <p className="mt-1 text-xs text-muted-foreground">{a.date}</p>
      </Link>
    );
  if (variant === "row")
    return (
      <Link to="/artikel/$slug" params={{ slug: a.slug }} className="group grid grid-cols-[120px_minmax(0,1fr)] gap-4 sm:grid-cols-[220px_minmax(0,1fr)]">
        <img src={a.image} alt={a.title} loading="lazy" className="aspect-[4/3] w-full rounded-md object-cover" />
        <div className="min-w-0">
          <span className="text-[11px] font-bold uppercase tracking-widest text-primary">{catName(a.category)}</span>
          <h3 className="mt-1 font-display text-lg font-bold leading-snug group-hover:text-primary sm:text-xl">{a.title}</h3>
          <p className="mt-2 hidden text-sm text-muted-foreground sm:block">{a.excerpt}</p>
          <p className="mt-2 text-xs text-muted-foreground">{a.author} · {a.date}</p>
        </div>
      </Link>
    );
  return (
    <Link to="/artikel/$slug" params={{ slug: a.slug }} className="group block">
      <div className="overflow-hidden rounded-md">
        <img src={a.image} alt={a.title} loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>
      <span className="mt-3 inline-block text-[11px] font-bold uppercase tracking-widest text-primary">{catName(a.category)}</span>
      <h3 className="mt-1 font-display text-xl font-bold leading-snug group-hover:text-primary">{a.title}</h3>
      <p className="mt-2 text-xs text-muted-foreground">{a.date} · {a.readMin} menit baca</p>
    </Link>
  );
}
