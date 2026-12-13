import { PageHeading } from "@/components/page-heading";

export default function ContactPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 pb-24">
      <PageHeading>Contact</PageHeading>
      <div className="prose prose-lg mt-16 max-w-none">
        <p>
          For questions, corrections, or collaboration, email{" "}
          <a href="mailto:hello@example.com">hello@example.com</a>.
        </p>
      </div>
    </main>
  );
}
