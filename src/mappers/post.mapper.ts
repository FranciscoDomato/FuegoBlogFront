import type { ApiPost, Post } from "@/types/post.interface";

export default function mapApiPostToPost(apiPost: ApiPost): Post {
  return {
    id: apiPost.id,
    slug: apiPost.slug,
    data: {
      title: apiPost.title,
      description: apiPost.excerpt,
      body: apiPost.body,
      author: apiPost.author,
      date: new Date(apiPost.date).toLocaleDateString(),
    },
  };
}
