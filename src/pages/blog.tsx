import { PageHeading } from "@/components/page-heading";
import { PostCard } from "@/components/post-card";
import { usePosts } from "@/hooks/usePosts";

export default function BlogPage() {
  const { data: posts = [], isPending, isError, error } = usePosts();

  return (
    <main className="mx-auto w-full max-w-3xl px-6 pb-24">
      <PageHeading>Blog</PageHeading>

      {isPending && (
        <p className="mt-16 text-center text-muted-foreground">
          Cargando artículos...
        </p>
      )}

      {isError && (
        <p className="mt-16 text-center text-destructive">
          {error instanceof Error
            ? error.message
            : "No se pudieron cargar los artículos."}
        </p>
      )}

      {!isPending && !isError && posts.length > 0 && (
        <div className="mt-16 flex flex-col gap-16">
          {posts.map((post) => (
            <PostCard key={post.id} slug={post.slug} data={post.data} />
          ))}
        </div>
      )}

      {!isPending && !isError && posts.length === 0 && (
        <p className="mt-16 text-center text-muted-foreground">No posts yet.</p>
      )}
    </main>
  );
}
