import { PageHeading } from "@/components/page-heading";

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 pb-24">
      <PageHeading>About</PageHeading>
      <div className="prose prose-lg mt-16 max-w-none">
        <p>
          The Long View is a blog about the things that take years to show up in
          the data, written slowly and revised often.
        </p>
        <p>
          Replace this text with your own story, background, and what readers
          can expect from your writing.
        </p>
      </div>
    </main>
  );
}
