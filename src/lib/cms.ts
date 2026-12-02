import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';
import { getPublicContent, getAdminContent } from './cms.functions';
export const publicContentQuery = queryOptions({queryKey:['public-content'],queryFn:()=>getPublicContent(),staleTime:30_000});
export const adminContentQuery = queryOptions({queryKey:['admin-content'],queryFn:()=>getAdminContent(),staleTime:0});
export const useSiteContent = () => useSuspenseQuery(publicContentQuery).data;
