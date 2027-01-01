import { createFileRoute } from "@tanstack/react-router";
import { useByline } from "@/components/bench-context";
import { BenchGallery } from "@/components/bench-gallery";
import { PageHero, References, SectionHead, Specs } from "@/components/editorial";
import { Ringdown } from "@/components/ringdown";
import { CrdsSchematic } from "@/components/schematics";
import { SiteFrame } from "@/components/site-frame";
import { CRDS_REFS } from "@/content/site";

export const Route = createFileRoute("/crds")({
  head: () => ({
    meta: [
      { title: "CRDS — Cavity ring-down spectroscopy · Lumen" },
      {
        name: "description",
        content:
          "Cavity ring-down spectroscopy for absolute absorption in non-reactive and reactive flows. The photon as a clock.",
      },
    ],
  }),
  component: CrdsPage,
});

function CrdsPage() {
  const byline = useByline();
  const refs = CRDS_REFS.map((item) =>
    item.authors === "This laboratory" ? { ...item, authors: byline } : item,
  );

  return (
    <SiteFrame>
      <PageHero kicker="Technique № 01 · Absorption" title={<>Cavity <em>ring-down</em> spectroscopy.</>}>
        <span className="quiet">Measure not how bright the light is, but how long it takes to disappear. </span>
        A pulse trapped between two mirrors decays at a rate set by the gas — and by almost nothing else.
      </PageHero>

      <section className="section-block veil">
        <SectionHead num="§ 01 — Principle" title={<>The photon <em>as a clock</em>.</>} />
        <div className="detail-grid">
          <div className="prose-lab">
            <p>
              A short pulse is sent into a cavity of two highly reflective mirrors. Inside, it bounces tens of thousands of times. A cell half a metre long behaves like a path of many kilometres.
            </p>
            <p>
              Each pass, the gas absorbs a little, and a little leaks through the mirror. We record only the leak, and watch it fade. The intensity is a pure exponential:
            </p>
            <p className="equation">I(t) = I₀ · exp(−t / τ)</p>
            <p>
              The lifetime τ holds the mirror loss and the absorption together. Measure it with the gas, and again without, and the absorption falls out — without ever trusting the laser’s power, the detector’s gain, or a dirty window.
            </p>
            <p>
              In a non-reactive jet that absorption is a passive scalar: methane, diluted, telling you where the marked gas went. In a flame the same clock can count a molecule the chemistry itself made. The layout does not change. The laser line does.
            </p>
          </div>
          <CrdsSchematic />
        </div>
        <Specs
          cells={[
            { dt: "Sensitivity", dd: <>α ~ <em>10⁻¹⁰</em> cm⁻¹</> },
            { dt: "Folded path", dd: <>~ <em>20 km</em></> },
            { dt: "A single decay", dd: <>≤ <em>100 μs</em></> },
            { dt: "A typical line", dd: <><em>1.65 μm</em> · CH₄</> },
          ]}
        />
      </section>

      <section className="section-block veil">
        <SectionHead num="§ 02 — Try the clock" title={<>Make the light <em>die faster</em>.</>} />
        <div className="detail-grid">
          <div className="prose-lab">
            <p>
              A better mirror holds the pulse longer, so the folded path grows and tiny absorptions have time to matter. Add a gas that absorbs, and the lifetime shortens. That shortening is the measurement.
            </p>
            <p>
              Drag either slider. The pale trace is the empty cavity. The ember trace is the same cavity with absorption added. Nothing here is a stored experiment — it is the equation, drawn so the idea is visible.
            </p>
          </div>
          <Ringdown />
        </div>
      </section>

      <section className="section-block veil">
        <SectionHead num="§ 03 — The bench" title={<>What sits on the <em>table</em>.</>} />
        <div className="prose-lab">
          <h3>Source</h3>
          <p>
            A distributed-feedback diode, tuned onto one line of methane near 1.65 μm. The linewidth sits below 10 MHz. Current and temperature hold it there. An external gate lets it flash for a few nanoseconds, then go dark.
          </p>
          <h3>Cavity</h3>
          <p>
            Two concave mirrors, reflectivity above 0.9995, about 50 cm apart on a rigid spacer. The spacer is the instrument: its thermal quiet is the baseline. Around it, a sealed cell, anti-reflection windows, and ports for the flow.
          </p>
          <h3>Detection</h3>
          <p>
            A fast infrared photodiode behind the output mirror, digitised quickly enough that one ring-down is over in tens of microseconds. A few hundred decays are averaged at each wavelength until the noise floor is the story, not the laser.
          </p>
          <h3>Where it points</h3>
          <p>
            Here the cavity is not a trace-gas alarm. It is a quantitative probe of mixing. Methane in nitrogen, into a co-flow of air, gives an absolute mole fraction with no calibration curve to argue about. The same mirrors, another laser, reach CO, CO₂, water, or — with a quantum-cascade source — NO. In the wider literature the same idea has counted radicals inside flames. That chapter can grow on this page as the films are filed.
          </p>
        </div>
      </section>

      <BenchGallery slot="crds" />

      <section className="section-block veil">
        <SectionHead num="§ 04 — Reading" title={<>Further <em>down</em> the beam.</>} />
        <References items={refs} />
      </section>
    </SiteFrame>
  );
}
