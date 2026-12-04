CREATE TABLE public.article_import_staging (id bigserial PRIMARY KEY, token text NOT NULL, payload jsonb NOT NULL);
GRANT INSERT ON public.article_import_staging TO anon;
GRANT USAGE ON SEQUENCE public.article_import_staging_id_seq TO anon;
GRANT ALL ON public.article_import_staging TO service_role;
ALTER TABLE public.article_import_staging ENABLE ROW LEVEL SECURITY;
CREATE POLICY "One-time import insert" ON public.article_import_staging FOR INSERT TO anon WITH CHECK (token = '1cc315702fefb28860842e6e0fe4366d');