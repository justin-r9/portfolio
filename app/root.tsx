import { useState } from "react";
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  isRouteErrorResponse,
  Link,
} from "react-router";
import type { Route } from "./+types/root";
import { THEME_INIT_SCRIPT } from "~/lib/theme";
import Masthead from "~/components/Masthead";
import SiteFooter from "~/components/SiteFooter";
import JerseyModal from "~/components/JerseyModal";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/public-sans/400.css";
import "@fontsource/public-sans/500.css";
import "@fontsource/public-sans/600.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/ibm-plex-mono/600.css";
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
  { rel: "icon", href: "/favicon.ico", sizes: "any" },
  { rel: "icon", type: "image/png", href: "/favicon-32.png", sizes: "32x32" },
  { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#F6F6F3" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  const [jerseyOpen, setJerseyOpen] = useState(false);

  return (
    <div className="flex min-h-[100svh] flex-col">
      <Masthead />
      <div className="flex-1">
        <Outlet context={{ openJersey: () => setJerseyOpen(true) }} />
      </div>
      <SiteFooter onOpenJersey={() => setJerseyOpen(true)} />
      <JerseyModal open={jerseyOpen} onClose={() => setJerseyOpen(false)} />
    </div>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let code = "500";
  let title = "Something went wrong";
  let message = "An unexpected error occurred while rendering this page.";

  if (isRouteErrorResponse(error)) {
    code = String(error.status);
    title = error.status === 404 ? "Page not found" : error.statusText || title;
    message =
      error.status === 404
        ? "This route does not exist on iyidobi.com. Return home or browse the work index."
        : message;
  }

  return (
    <div className="flex min-h-[100svh] flex-col">
      <Masthead />
      <main className="annual-container flex-1 py-24">
        <div className="max-w-xl">
          <p className="font-mono text-[12px] ink-accent mb-3 tnum">ERROR {code}</p>
          <h1 className="font-serif text-[clamp(2.5rem,6vw,4rem)] leading-[1.0] ink-primary mb-4">
            {title}
          </h1>
          <p className="text-[16px] ink-secondary mb-8 leading-relaxed">{message}</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/" className="btn-ink">
              Return to Home
            </Link>
            <Link to="/work" className="btn-outline">
              Browse Work
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
