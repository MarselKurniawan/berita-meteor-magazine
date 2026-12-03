import type { Article } from '@/lib/news';

export function ArticleCover({ article, className = '', priority = false, controls = false }: { article: Article; className?: string; priority?: boolean; controls?: boolean }) {
 if (article.cover_video) return <video aria-label={article.title} src={article.cover_video} poster={article.image || undefined} className={className} controls={controls} autoPlay={!controls} muted={!controls} loop={!controls} playsInline preload={priority ? 'metadata' : 'none'} />;
 if (!article.image) return <div className={`bg-muted ${className}`} />;
 return <img src={article.image} alt={article.title} className={className} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} />;
}