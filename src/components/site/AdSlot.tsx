export function AdSlot({ size = "leaderboard", className = "" }: { size?: "leaderboard" | "rectangle" | "skyscraper"; className?: string }) {
  const dims = { leaderboard: "970 × 90", rectangle: "300 × 250", skyscraper: "300 × 600" }[size];
  const h = { leaderboard: "h-24", rectangle: "h-[250px]", skyscraper: "h-[600px]" }[size];
  return (
    <aside aria-label="Ruang iklan" className={`relative flex ${h} w-full flex-col items-center justify-center gap-1 overflow-hidden rounded-md border border-dashed border-primary/40 bg-ad text-center ${className}`}>
      <span className="absolute left-2 top-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Iklan</span>
      <p className="font-display text-lg font-bold text-foreground">Ruang Iklan Tersedia</p>
      <p className="text-xs text-muted-foreground">{dims} px · Pasang brand Anda di sini</p>
      <a href="mailto:meteornewsonline@gmail.com?subject=Pasang%20Iklan" className="mt-1 text-xs font-semibold text-primary underline-offset-2 hover:underline">Hubungi tim iklan →</a>
    </aside>
  );
}
