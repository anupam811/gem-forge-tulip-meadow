import { createFileRoute, Link } from "@tanstack/react-router";
import { useBench, useByline } from "@/components/bench-context";
import { BenchGallery } from "@/components/bench-gallery";
import { SiteFrame } from "@/components/site-frame";
import { SectionHead } from "@/components/editorial";
import { APP_NAME, BENCH_PAPERS } from "@/content/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${APP_NAME} — Seeing the invisible inside a moving fluid` },
      {
        name: "description",
        content:
          "Laser diagnostics for flows that mix and flows that burn. Cavity ring-down spectroscopy and laser-induced fluorescence.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const byline = useByline();
  const { identity } = useBench();
  const email = identity.email.trim();
  const line = identity.line.trim();

  return (
    <SiteFrame>
      <section className="hero">
        <div className="hero-meta">
          <p>Optical diagnostics · non-reactive and reactive flows</p>
          <p>CRDS · LIF</p>
        </div>
        <h1 className="display-hero">
          Seeing the <em>invisible</em>
          <br />
          inside a moving
          <br />
          fluid.
        </h1>
        <div className="hero-bottom">
          <p className="lede">
            <span className="quiet">Laser spectroscopy for the quiet science of mixing, and for flames — </span>
            species and temperature, measured without a probe in the stream.{" "}
            <span className="quiet">Two techniques. One rule: let light do the work.</span>
          </p>
          <p className="meta flex items-center gap-3">
            <span className="inline-block h-px w-8 bg-muted" />
            Scroll to descend
          </p>
          <p className="meta md:text-right">
            MMXXVI
            <br />
            Point · and field
          </p>
        </div>
      </section>

      <section className="section-block veil">
        <SectionHead num="§ 01 — How to read a flow" title={<>Three questions for <em>one photon</em>.</>} />
        <div className="beats">
          <article className="beat">
            <p className="meta">01</p>
            <strong>Send light in</strong>
            <p className="text-lg leading-snug text-pretty">
              A short pulse, or a sheet thin as a page. Nothing solid enters the flow — no wire, no pitot, no disturbance worth counting.
            </p>
          </article>
          <article className="beat">
            <p className="meta">02</p>
            <strong>Keep one answer</strong>
            <p className="text-lg leading-snug text-pretty">
              A molecule can swallow the photon, or take it and give a redder one back. Everything else — scatter, flame glow, laser flicker — is refused.
            </p>
          </article>
          <article className="beat">
            <p className="meta">03</p>
            <strong>Time, or a picture</strong>
            <p className="text-lg leading-snug text-pretty">
              Ring-down times how fast the light dies. Fluorescence photographs where it was reborn. A number at a point, or a whole field.
            </p>
          </article>
        </div>
      </section>

      <section className="section-block veil">
        <SectionHead num="§ 02 — Techniques" title={<>Two benches. <em>Enter</em> either one.</>} />
        <div className="method-cards">
          <Link to="/crds" className="method-card">
            <p className="meta text-accent">Technique № 01 · Absorption</p>
            <h3 className="card-title">
              Cavity <em>ring-down</em> spectroscopy
            </h3>
            <p className="card-copy">
              Trap a pulse between two mirrors. Measure the time it takes to die. That decay is the absorption — free of laser noise, free of drift. A point. Absolute.
            </p>
            <span className="enter">Enter the CRDS bench</span>
          </Link>
          <Link to="/lif" className="method-card">
            <p className="meta text-accent">Technique № 02 · Fluorescence</p>
            <h3 className="card-title">
              Laser-induced <em>fluorescence</em>
            </h3>
            <p className="card-copy">
              A thin sheet slices the flow. A tracer absorbs, re-emits, and an intensifier keeps the glow, pixel by pixel. Not a point — a field of mixing or of flame.
            </p>
            <span className="enter">Enter the LIF bench</span>
          </Link>
        </div>
        <p className="lede mt-10">
          <span className="quiet">Speed is a different question of the light — particles, or molecules tagged and watched as they move. </span>
          These benches answer composition and temperature.{" "}
          <Link to="/flows" className="text-accent">
            The jet that only mixes, and the one that burns.
          </Link>
        </p>
      </section>

      <section className="section-block veil" id="research">
        <SectionHead num="§ 03 — Research" title={<>Selected <em>work</em> from the bench.</>} />
        <div className="refs">
          {BENCH_PAPERS.map((paper) => (
            <article className="ref" key={paper.n}>
              <div className="num">№ {paper.n}</div>
              <p className="cite">
                {byline} — <em>{paper.title}</em>
              </p>
              <div className="year">
                {paper.venue} · {paper.year}
              </div>
            </article>
          ))}
        </div>
      </section>

      <BenchGallery slot="home" />

      <section className="section-block veil" id="contact">
        <p className="section-num">§ 04 — Correspondence</p>
        <h2 className="display-page mt-6">
          Let us <em>illuminate</em> the next flow.
        </h2>
        {line ? <p className="lede mt-6">{line}</p> : null}
        <div className="mt-8 flex flex-wrap gap-3">
          {email ? (
            <a className="pill" href={`mailto:${email}`}>
              Write to the bench
            </a>
          ) : (
            <Link to="/log" className="pill">
              Write to the bench
            </Link>
          )}
          <Link to="/log" className="pill ghost">
            File a still or a film
          </Link>
        </div>
      </section>
    </SiteFrame>
  );
}
