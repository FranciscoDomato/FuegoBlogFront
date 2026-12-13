import { PageHeading } from "@/components/page-heading";
import { PostCard } from "@/components/post-card";

export default async function BlogIndexPage() {
  const posts = [
    {
      slug: "hola",
      data: {
        title: "string",
        description: "string",
        date: "string",
        author: "string",
      },
    },
  ];

  return (
    <main className="mx-auto w-full max-w-3xl px-6 pb-24">
      <PageHeading>Blog</PageHeading>
      {posts.length > 0 ? (
        <div className="mt-16 flex flex-col gap-16">
          {posts.map((post) => (
            <PostCard key={post.slug} slug={post.slug} data={post.data} />
          ))}
        </div>
      ) : (
        <p className="mt-16 text-center text-muted-foreground">No posts yet.</p>
      )}
    </main>
  );
}
