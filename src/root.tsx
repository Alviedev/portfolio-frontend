import type { ReactNode } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration, useLocation } from "react-router";
import { I18nProvider } from "./i18n";
import { langFromPath } from "./i18n/paths";
import { themeScript } from "./lib/theme";
import "./index.css";

/** The HTML document around every page. Its <head> is filled from each route's meta(). */
export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  return (
    // The theme script adds a class to <html> before the app starts, so React expects the mismatch.
    <html lang={langFromPath(pathname)} suppressHydrationWarning>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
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
  return (
    <I18nProvider>
      <Outlet />
    </I18nProvider>
  );
}

/** Shown for a moment on URLs that weren't pre-rendered (unknown pages), while the app loads. */
export function HydrateFallback() {
  return null;
}
