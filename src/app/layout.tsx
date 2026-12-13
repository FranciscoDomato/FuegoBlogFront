import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Outlet } from "react-router";

export function RootLayout() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground antialiased">
      <SiteHeader />
      <Outlet />
      <SiteFooter />
    </div>
  );
}
