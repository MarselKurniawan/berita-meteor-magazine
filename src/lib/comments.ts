import { queryOptions } from '@tanstack/react-query';
import { getArticleComments,getCommentHistory } from './comments.functions';
export const articleCommentsQuery=(slug:string,page=0)=>queryOptions({queryKey:['article-comments',slug,page],queryFn:()=>getArticleComments({data:{slug,page}}),staleTime:10_000});
export const commentHistoryQuery=(page=0)=>queryOptions({queryKey:['comment-history',page],queryFn:()=>getCommentHistory({data:{page}}),staleTime:0});