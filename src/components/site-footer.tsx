import { Link } from "react-router";

export function SiteFooter() {
  return (
    <footer className="mx-auto mt-16 flex w-full max-w-3xl flex-col gap-4 border-t px-6 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
      <p>The Long View</p>
      <nav aria-label="Footer" className="flex gap-5">
        <Link to="/" className="hover:text-foreground">
          Blog
        </Link>
        <Link to="/about" className="hover:text-foreground">
          About
        </Link>
        <Link to="/contact" className="hover:text-foreground">
          Contact
        </Link>
      </nav>
    </footer>
  );
}
