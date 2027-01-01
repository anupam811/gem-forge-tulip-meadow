import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { BenchProvider } from "@/components/bench-context";
import { NotFound } from "@/components/site-frame";
import { APP_NAME } from "@/content/site";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: `${APP_NAME} — Laser diagnostics for flows` },
      {
        name: "description",
        content:
          "Cavity ring-down spectroscopy and planar laser-induced fluorescence for non-reactive and reactive flows. Species and temperature, measured with light.",
      },
      { name: "theme-color", content: "#e8e6df" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "stylesheet", href: "https://cdn.jsdelivr.net/fontsource/fonts/instrument-serif@latest/latin-400-normal.css" },
      { rel: "stylesheet", href: "https://cdn.jsdelivr.net/fontsource/fonts/instrument-serif@latest/latin-400-italic.css" },
      { rel: "stylesheet", href: "https://cdn.jsdelivr.net/fontsource/fonts/jetbrains-mono@latest/latin-400-normal.css" },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  component: () => (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <BenchProvider>
            <Outlet />
          </BenchProvider>
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
  notFoundComponent: NotFound,
});
