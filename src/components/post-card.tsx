import { Link } from "react-router";
import { PostMeta } from "@/components/post-meta";

type PostCardProps = {
  slug: string;
  data: {
    title: string;
    description?: string;
    date: string;
    author: string;
  };
};

export function PostCard({ slug, data }: PostCardProps) {
  return (
    <article className="flex flex-col gap-4">
      <h2 className="text-3xl font-bold text-balance">
        <Link to={`/blog/${slug}`} className="hover:text-primary">
          {data.title}
        </Link>
      </h2>
      {data.description && (
        <p className="text-lg leading-relaxed text-pretty">
          {data.description}
        </p>
      )}
      <PostMeta author={data.author} date={data.date} />
    </article>
  );
}
