import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Heart, MessageCircle, Share2, ArrowLeft, Volume2, VolumeX, Send, X } from "lucide-react";
import logo from "@/assets/berita-meteor-logo.png.asset.json";
import { shorts, type Short } from "@/lib/news";
import { ShareBar } from "@/components/site/SocialIcons";

export const Route = createFileRoute("/shorts")({
  head: () => ({
    meta: [
      { title: "Meteor Shorts — Video Pendek Berita Meteor" },
      { name: "description", content: "Tonton video berita pendek dari Berita Meteor. Scroll, like, komentar, dan bagikan." },
      { property: "og:title", content: "Meteor Shorts" },
      { property: "og:description", content: "Video berita pendek dari Berita Meteor." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShortsPage,
});

function ShortsPage() {
  const [muted, setMuted] = useState(true);
  return (
    <div className="h-dvh bg-foreground text-background">
      <div className="fixed inset-x-0 top-0 z-20 flex items-center justify-between p-4">
        <Link to="/" className="flex items-center gap-2 rounded-full bg-background/90 px-3 py-1.5 text-foreground"><ArrowLeft className="h-4 w-4" /><img src={logo.url} alt="Berita Meteor" className="h-7" /></Link>
        <button onClick={() => setMuted(!muted)} aria-label={muted ? "Nyalakan suara" : "Matikan suara"} className="rounded-full bg-background/20 p-2.5 backdrop-blur">{muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}</button>
      </div>
      <div className="h-dvh snap-y snap-mandatory overflow-y-scroll">
        {shorts.map((s) => <ShortItem key={s.id} s={s} muted={muted} />)}
      </div>
    </div>
  );
}

function ShortItem({ s, muted }: { s: Short; muted: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [liked, setLiked] = useState(false);
  const [panel, setPanel] = useState<"none" | "comments" | "share">("none");
  const [comments, setComments] = useState(s.comments);
  const [text, setText] = useState("");

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) { v.play().catch(() => {}); } else v.pause();
    }, { threshold: 0.6 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const fmt = (n: number) => (n >= 1000 ? (n / 1000).toFixed(1) + "rb" : String(n));
  const url = typeof window === "undefined" ? "" : `${window.location.origin}/shorts#${s.id}`;

  return (
    <section id={s.id} className="relative flex h-dvh snap-start items-center justify-center">
      <div className="relative h-full w-full max-w-[min(100vw,calc(100dvh*9/16))] overflow-hidden bg-foreground sm:rounded-xl">
        <video ref={ref} src={s.src} poster={s.poster} loop playsInline muted={muted} preload="none"
          onClick={(e) => (e.currentTarget.paused ? e.currentTarget.play() : e.currentTarget.pause())}
          className="h-full w-full object-cover" />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-foreground/80 via-transparent to-transparent" />
        <div className="absolute bottom-6 left-4 right-20">
          <p className="font-bold">{s.author}</p>
          <p className="mt-1 text-sm opacity-90">{s.caption}</p>
        </div>
        <div className="absolute bottom-8 right-3 flex flex-col items-center gap-5">
          <button onClick={() => setLiked(!liked)} aria-label="Suka" className="flex flex-col items-center gap-1 text-xs font-semibold">
            <span className="rounded-full bg-background/15 p-3 backdrop-blur"><Heart className={`h-6 w-6 ${liked ? "fill-primary text-primary" : ""}`} /></span>{fmt(s.likes + (liked ? 1 : 0))}
          </button>
          <button onClick={() => setPanel("comments")} aria-label="Komentar" className="flex flex-col items-center gap-1 text-xs font-semibold">
            <span className="rounded-full bg-background/15 p-3 backdrop-blur"><MessageCircle className="h-6 w-6" /></span>{comments.length}
          </button>
          <button onClick={() => setPanel("share")} aria-label="Bagikan" className="flex flex-col items-center gap-1 text-xs font-semibold">
            <span className="rounded-full bg-background/15 p-3 backdrop-blur"><Share2 className="h-6 w-6" /></span>Bagikan
          </button>
        </div>
        {panel !== "none" && (
          <div className="absolute inset-x-0 bottom-0 z-10 max-h-[60%] overflow-y-auto rounded-t-2xl bg-background p-5 text-foreground">
            <div className="mb-4 flex items-center justify-between">
              <p className="font-display text-lg font-bold">{panel === "comments" ? `${comments.length} Komentar` : "Bagikan video"}</p>
              <button onClick={() => setPanel("none")} aria-label="Tutup"><X className="h-5 w-5" /></button>
            </div>
            {panel === "share" ? <ShareBar url={url} title={s.caption} /> : (
              <>
                <ul className="space-y-3">
                  {comments.length === 0 && <li className="text-sm text-muted-foreground">Jadilah yang pertama berkomentar.</li>}
                  {comments.map((c, i) => <li key={i} className="text-sm"><b>{c.user}</b> <span className="text-muted-foreground">{c.text}</span></li>)}
                </ul>
                <form className="mt-4 flex gap-2" onSubmit={(e) => { e.preventDefault(); if (!text.trim()) return; setComments([...comments, { user: "kamu", text }]); setText(""); }}>
                  <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Tulis komentar..." className="min-w-0 flex-1 rounded-full border border-border px-4 py-2 text-sm outline-hidden focus:border-primary" />
                  <button aria-label="Kirim" className="rounded-full bg-primary p-2.5 text-primary-foreground"><Send className="h-4 w-4" /></button>
                </form>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
