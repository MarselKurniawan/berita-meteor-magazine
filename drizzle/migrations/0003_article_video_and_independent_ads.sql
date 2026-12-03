ALTER TABLE public.articles ADD COLUMN IF NOT EXISTS cover_video text NOT NULL DEFAULT '';
CREATE OR REPLACE FUNCTION public.is_published_editorial_media(media_name text) RETURNS boolean LANGUAGE sql STABLE SECURITY INVOKER SET search_path = public AS $$
 SELECT EXISTS(SELECT 1 FROM public.articles a WHERE a.status='published' AND ('media:'||media_name IN(a.image,a.cover_video)))
 OR EXISTS(SELECT 1 FROM public.shorts s WHERE s.status='published' AND ('media:'||media_name IN(s.src,s.poster)))
 OR EXISTS(SELECT 1 FROM public.site_settings c WHERE CASE WHEN c.data ? 'adCampaigns' THEN EXISTS(SELECT 1 FROM jsonb_array_elements(c.data->'adCampaigns') ad WHERE ad->>'enabled'='true' AND ad->>'image'='media:'||media_name) ELSE c.data->'ads'->>'image'='media:'||media_name AND c.data->'ads'->>'enabled'='true' END);
$$;
GRANT EXECUTE ON FUNCTION public.is_published_editorial_media(text) TO anon,authenticated,service_role;
ALTER POLICY "Published media read" ON storage.objects TO anon USING(bucket_id='editorial-media' AND public.is_published_editorial_media(name));
ALTER POLICY "Admin or published media read" ON storage.objects TO authenticated USING(bucket_id='editorial-media' AND ((SELECT public.has_role((SELECT auth.uid()),'admin')) OR public.is_published_editorial_media(name)));