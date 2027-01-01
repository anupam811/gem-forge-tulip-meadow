import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { BenchGallery } from "@/components/bench-gallery";
import { PageHero, SectionHead } from "@/components/editorial";
import { SiteFrame } from "@/components/site-frame";

export const Route = createFileRoute("/flows")({
  head: () => ({
    meta: [
      { title: "Flows — mixing and flames · Lumen" },
      {
        name: "description",
        content:
          "The same laser diagnostics, asked two questions: how a non-reactive flow mixes, and where a reactive flow burns.",
      },
    ],
  }),
  component: FlowsPage,
});

const ROWS = [
  {
    label: "The question",
    quiet: "Where did the marked gas go?",
    burn: "Where is the reaction, and what did it leave behind?",
  },
  {
    label: "What glows or absorbs",
    quiet: "A tracer we added — methane, acetone, NO, toluene.",
    burn: "Often a radical or a product the chemistry made — OH, CH, CO, NO.",
  },
  {
    label: "The enemy of the picture",
    quiet: "Laser noise, drift, a dirty window.",
    burn: "The flame’s own light, quenching, and a beam bent by heat.",
  },
] as const;

function FlowsPage() {
  const [regime, setRegime] = useState<"quiet" | "burn">("quiet");

  return (
    <SiteFrame>
      <PageHero kicker="Both regimes" title={<>Mixing. <em>Or</em> burning.</>}>
        <span className="quiet">The photon does not care whether the gas is on its way to a flame. </span>
        It cares what a molecule does with it. The question changes. The benches do not.
      </PageHero>

      <section className="section-block veil">
        <SectionHead num="§ 01 — Two questions" title={<>Same light. <em>Different ask.</em></>} />
        <div className="seg mb-8" role="group" aria-label="Flow regime">
          <button type="button" data-on={regime === "quiet"} onClick={() => setRegime("quiet")}>
            Non-reactive
          </button>
          <button type="button" data-on={regime === "burn"} onClick={() => setRegime("burn")}>
            Reactive
          </button>
        </div>
        <div className="split-cards">
          <article data-dim={regime === "burn" ? "true" : undefined} className={regime === "burn" ? "opacity-60" : undefined}>
            <h3>Non-reactive · the gas is a passenger</h3>
            <p className="mt-4 font-serif text-3xl leading-tight text-balance">
              It mixes. It does not burn.
            </p>
            <p className="mt-4 text-lg leading-snug text-pretty">
              Methane diluted in nitrogen, acetone vapour, a trace of nitric oxide — released into air. The molecule is there to report where its stream went, how sharp the interface is, and sometimes how warm a flow is when chemistry is not the point.
            </p>
            <p className="mt-4 text-lg leading-snug text-pretty">
              Ring-down gives an absolute number at one station. Fluorescence gives the shape of the whole field. Together they test mixing models without a calibration argument.
            </p>
            <Link to="/crds" className="enter">
              The absorption bench
            </Link>
          </article>
          <article className={regime === "quiet" ? "opacity-60" : undefined}>
            <h3>Reactive · the gas is a reactant</h3>
            <p className="mt-4 font-serif text-3xl leading-tight text-balance">
              New molecules appear that we did not seed.
            </p>
            <p className="mt-4 text-lg leading-snug text-pretty">
              OH traces hot burned gas. CH sits in the thin sheet where the reaction lives. CO tells you carbon is finishing its work. The laser is tuned to one of them, and the camera is gated so the flame’s glow does not drown the answer.
            </p>
            <p className="mt-4 text-lg leading-snug text-pretty">
              The benches on this site were built for non-reactive flows. The same optics are how reactive flows are read. File those stills and films — they collect on this page.
            </p>
            <Link to="/lif" className="enter">
              The fluorescence bench
            </Link>
          </article>
        </div>
      </section>

      <section className="section-block veil">
        <SectionHead num="§ 02 — Side by side" title={<>What changes, <em>what does not</em>.</>} />
        <div className="specs">
          {ROWS.map((row) => (
            <div className="cell span-all" key={row.label}>
              <dt>{row.label}</dt>
              <dd className="grid gap-3 md:grid-cols-2">
                <span>
                  <em>Quiet. </em>
                  {row.quiet}
                </span>
                <span>
                  <em>Burning. </em>
                  {row.burn}
                </span>
              </dd>
            </div>
          ))}
        </div>
        <p className="lede mt-10">
          <span className="quiet">What does not change: </span>
          no probe in the stream, a laser with a chosen colour, and a refusal to believe raw brightness until time or a second picture has checked it.
        </p>
      </section>

      <BenchGallery slot="flows" />
    </SiteFrame>
  );
}
