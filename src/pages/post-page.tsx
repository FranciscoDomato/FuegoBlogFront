import { ArrowLeft } from "lucide-react";
import { PostMeta } from "@/components/post-meta";
import Markdown from "react-markdown";
import { Link, useParams } from "react-router";

export default async function PostPage() {
  const post = {
    body: "My first drafts were long because I was still working out what I thought. The length was not a sign of depth. It was a record of my own confusion.\n\nThe hard part is knowing which paragraphs are for me and which are for the reader. I have started writing the full draft first, then reading it once and asking what a stranger would miss if I deleted a section. Most of the time the answer is nothing.\n\nWhat surprised me is how much the shorter versions improved. With fewer words in the way, the one idea that mattered finally had room to stand on its own.\n",
    collection: "blog",
    data: {
      author: "Jordan Lee",
      date: "2026-12-08",
      description: "Every draft I cut down made the next one easier to finish.",
      status: "published",
      tags: ["writing"],
      title: "Learning to write shorter",
    },
  };

  const { article } = useParams<{ article: string }>();
  console.log(article);

  return (
    <main className="mx-auto w-full max-w-3xl px-6 pb-24">
      <article className="pt-16">
        <header className="flex flex-col gap-4 border-b border-border pb-8">
          <h1 className="text-4xl font-bold text-balance">{post.data.title}</h1>
          <PostMeta author={post.data.author} date={post.data.date} />
        </header>
        <div className="prose prose-lg mt-10 max-w-none">
          <Markdown>{post.body}</Markdown>
        </div>{" "}
      </article>
      <Link
        to="/"
        className="mt-16 inline-flex items-center gap-2 font-bold text-primary hover:underline"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        All posts
      </Link>
    </main>
  );
}
