export type PostStatus = "draft" | "published";

export interface ApiPost {
  id: number;
  title: string;
  slug: string;
  date: string;
  author: string;
  excerpt: string;
  body: string;
  status: PostStatus;
  created_at: string;
  updated_at: string;
}

export interface Post {
  id: number;
  slug: string;
  data: {
    title: string;
    description: string;
    body: string;
    author: string;
    date: string;
  };
}
