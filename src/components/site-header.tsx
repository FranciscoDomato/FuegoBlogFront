import { NavLink, useLocation } from "react-router";
import { cn } from "@/lib/utils";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  const { pathname } = useLocation();

  return (
    <header className="mx-auto flex w-full max-w-3xl flex-col gap-4 px-6 pt-8 sm:flex-row sm:items-center sm:justify-between">
      <NavLink to="/" end className="text-2xl font-bold hover:text-primary">
        The Long View
      </NavLink>
      <nav aria-label="Primary">
        <ul className="flex gap-5 text-lg font-bold">
          {navigation.map(({ label, href }) => (
            <li key={href}>
              <NavLink
                to={href}
                end={href === "/"}
                className={({ isActive }) => {
                  const active =
                    isActive || (href === "/" && pathname.startsWith("/blog/"));
                  return cn("hover:text-primary", active && "text-primary");
                }}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
