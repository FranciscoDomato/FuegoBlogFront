import { blogApi } from "@/api/blog.api";
import mapApiPostToPost from "@/mappers/post.mapper";
import type { ApiPost, Post } from "@/types/post.interface";

export async function getPostsAction(): Promise<Post[]> {
  const { data } = await blogApi.get<ApiPost[]>("/posts");
  return data.map(mapApiPostToPost);
}
