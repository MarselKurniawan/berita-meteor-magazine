ALTER TABLE public.articles ADD COLUMN IF NOT EXISTS body_rich jsonb;
CREATE TABLE public.article_comments (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 article_slug text NOT NULL REFERENCES public.articles(slug) ON DELETE CASCADE,
 author_name text NOT NULL CHECK(char_length(btrim(author_name)) BETWEEN 1 AND 80),
 body text NOT NULL CHECK(char_length(btrim(body)) BETWEEN 1 AND 2000),
 created_at timestamptz NOT NULL DEFAULT now(),
 deleted_at timestamptz
);
GRANT SELECT ON public.article_comments TO anon,authenticated;
GRANT INSERT(article_slug,author_name,body) ON public.article_comments TO anon,authenticated;
GRANT UPDATE(deleted_at) ON public.article_comments TO authenticated;
GRANT ALL ON public.article_comments TO service_role;
ALTER TABLE public.article_comments ENABLE ROW LEVEL SECURITY;
CREATE INDEX article_comments_slug_date_idx ON public.article_comments(article_slug,created_at DESC);
CREATE INDEX article_comments_date_idx ON public.article_comments(created_at DESC);
CREATE POLICY "Readers view published comments" ON public.article_comments FOR SELECT TO anon USING(deleted_at IS NULL AND EXISTS(SELECT 1 FROM public.articles a WHERE a.slug=article_slug AND a.status='published'));
CREATE POLICY "Readers or admins view comments" ON public.article_comments FOR SELECT TO authenticated USING((SELECT public.has_role((SELECT auth.uid()),'admin')) OR (deleted_at IS NULL AND EXISTS(SELECT 1 FROM public.articles a WHERE a.slug=article_slug AND a.status='published')));
CREATE POLICY "Readers create published comments" ON public.article_comments FOR INSERT TO anon,authenticated WITH CHECK(deleted_at IS NULL AND EXISTS(SELECT 1 FROM public.articles a WHERE a.slug=article_slug AND a.status='published'));
CREATE POLICY "Admins moderate comments" ON public.article_comments FOR UPDATE TO authenticated USING((SELECT public.has_role((SELECT auth.uid()),'admin'))) WITH CHECK((SELECT public.has_role((SELECT auth.uid()),'admin')));