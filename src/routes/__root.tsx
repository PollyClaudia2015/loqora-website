import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { useEffect } from "react";

import appCss from "../styles.css?url";
import "@/i18n";
import { installSmoothAnchorScroll } from "@/lib/smooth-scroll";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "LOQORA® — Operational Coordination Platform" },
      { name: "description", content: "LOQORA coordinates communication, scheduling, reminders and workflows for clinics, restaurants and real estate businesses." },
      { name: "author", content: "LOQORA" },
      { property: "og:site_name", content: "LOQORA" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "LOQORA® — Operational Coordination Platform" },
      { name: "twitter:title", content: "LOQORA® — Operational Coordination Platform" },
      { property: "og:description", content: "LOQORA coordinates communication, scheduling, reminders and workflows for clinics, restaurants and real estate businesses." },
      { name: "twitter:description", content: "LOQORA coordinates communication, scheduling, reminders and workflows for clinics, restaurants and real estate businesses." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/0d503a0c-fac6-488e-b1ac-fa8b122d71da/id-preview-2445bace--a5a52221-d573-4ccf-8533-f2e8792f88f8.lovable.app-1780913568791.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/0d503a0c-fac6-488e-b1ac-fa8b122d71da/id-preview-2445bace--a5a52221-d573-4ccf-8533-f2e8792f88f8.lovable.app-1780913568791.png" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "LOQORA",
          url: "https://loqora.es/",
          description:
            "LOQORA is an operational coordination platform for clinics, restaurants and real estate businesses. It connects communication, scheduling, reminders, customer follow-up and operational workflows into one coordinated layer to reduce no-shows, automate repetitive tasks and improve customer experience.",
          knowsAbout: [
            "Operational Coordination",
            "Clinic Management",
            "Restaurant Operations",
            "Real Estate Operations",
            "Appointment Scheduling",
            "Customer Communication",
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "LOQORA",
          url: "https://loqora.es/",
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  useEffect(() => {
    installSmoothAnchorScroll();
  }, []);
  return <Outlet />;
}
