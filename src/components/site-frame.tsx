import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { useBenchMaybe } from "@/components/bench-context";
import { FieldCanvas } from "@/components/field-canvas";
import { EMPTY_IDENTITY } from "@/lib/pieces";

const LINKS = [
  { to: "/crds", label: "CRDS" },
  { to: "/lif", label: "LIF" },
  { to: "/flows", label: "Flows" },
  { to: "/log", label: "Log" },
] as const;

function statusFor(path: string) {
  if (path.startsWith("/crds")) return "CRDS · locked";
  if (path.startsWith("/lif")) return "LIF · sheet on";
  if (path.startsWith("/flows")) return "Both regimes";
  if (path.startsWith("/log")) return "Logging";
  return "Beam stable";
}

export function SiteFrame({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);
  const { identity } = useBenchMaybe() ?? { identity: EMPTY_IDENTITY };

  useEffect(() => {
    setOpen(false);
  }, [path]);

  const signed = identity.name.trim();

  return (
    <>
      <FieldCanvas />
      <div className="grain" aria-hidden="true" />
      <nav className="fixed inset-x-0 top-0 z-30 border-b border-ink/10 bg-paper/90 backdrop-blur-md">
        <div className="flex items-center justify-between gap-4 px-6 py-3 md:px-12">
          <Link to="/" className="font-serif text-2xl tracking-tight text-ink no-underline">
            Lumen<span className="text-accent">.</span>
          </Link>
          <ul className="hidden list-none gap-8 md:flex">
            {LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="nav-link" data-status={path === link.to ? "active" : undefined}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <p className="meta hidden items-center gap-2 sm:flex">
              <span className="status-dot" aria-hidden="true" />
              {statusFor(path)}
            </p>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center border border-ink/15 md:hidden"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        {open ? (
          <div className="menu-panel md:hidden">
            <Link to="/">Home</Link>
            {LINKS.map((link) => (
              <Link key={link.to} to={link.to}>
                {link.label}
              </Link>
            ))}
          </div>
        ) : null}
      </nav>
      <main className="site-main">{children}</main>
      <footer className="foot">
        <div className="grid gap-10 border-b border-paper/15 pb-12 md:grid-cols-4">
          <div className="md:col-span-1">
            <p className="foot-brand">
              Lumen<em>.</em>
            </p>
            <p className="mt-4 max-w-xs text-lg leading-snug text-paper/80">
              {signed || "Optical diagnostics"} — light, instead of a probe, inside a moving fluid.
            </p>
          </div>
          <div>
            <p className="foot-label">Lab</p>
            <ul className="flex list-none flex-col gap-2 text-base">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/flows">Flows</Link>
              </li>
              <li>
                <Link to="/log">Log</Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="foot-label">Techniques</p>
            <ul className="flex list-none flex-col gap-2 text-base">
              <li>
                <Link to="/crds">CRDS</Link>
              </li>
              <li>
                <Link to="/lif">LIF</Link>
              </li>
              <li>
                <Link to="/" hash="research">
                  Publications
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="foot-label">Signal</p>
            <ul className="flex list-none flex-col gap-2 text-base">
              <li>
                {identity.email.trim() ? (
                  <a href={`mailto:${identity.email.trim()}`}>Email</a>
                ) : (
                  <Link to="/log">Leave an address</Link>
                )}
              </li>
              <li>
                <Link to="/" hash="contact">
                  Correspondence
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-2 pt-6 font-mono text-xs tracking-widest text-paper/50 uppercase sm:flex-row sm:justify-between">
          <p>© MMXXVI · Optical diagnostics</p>
          <p>High-power lasers live here · eyewear on.</p>
        </div>
      </footer>
    </>
  );
}

export function NotFound() {
  return (
    <SiteFrame>
      <header className="page-hero">
        <p className="kicker">Out of the sheet</p>
        <h1 className="display-page">
          This beam <em>missed</em>.
        </h1>
        <Link to="/" className="pill mt-10 w-fit">
          Return to the bench
        </Link>
      </header>
    </SiteFrame>
  );
}
