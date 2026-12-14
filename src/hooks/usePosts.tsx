import { useQuery } from "@tanstack/react-query";
import { getPostsAction } from "@/actions/get-posts.action";

export const POSTS_QUERY_KEY = ["posts"] as const;

export function usePosts() {
  return useQuery({
    queryKey: POSTS_QUERY_KEY,
    queryFn: getPostsAction,
    staleTime: 1000 * 60 * 5,
  });
}
