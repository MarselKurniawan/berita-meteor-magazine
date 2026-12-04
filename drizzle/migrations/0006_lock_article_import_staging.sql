DROP POLICY "One-time import insert" ON public.article_import_staging;
REVOKE ALL ON public.article_import_staging FROM anon, authenticated;
COMMENT ON TABLE public.article_import_staging IS 'DEPRECATED: one-time article import staging, no longer used';