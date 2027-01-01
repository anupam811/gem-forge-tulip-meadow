import { createFileRoute } from "@tanstack/react-router";
import { useByline } from "@/components/bench-context";
import { BenchGallery } from "@/components/bench-gallery";
import { PageHero, References, SectionHead, Specs } from "@/components/editorial";
import { LifSheet } from "@/components/lif-sheet";
import { LifSchematic } from "@/components/schematics";
import { SiteFrame } from "@/components/site-frame";
import { LIF_REFS } from "@/content/site";

export const Route = createFileRoute("/lif")({
  head: () => ({
    meta: [
      { title: "LIF — Laser-induced fluorescence · Lumen" },
      {
        name: "description",
        content:
          "Planar laser-induced fluorescence for mixing and flames. Acetone, nitric oxide, and toluene, read by an intensified camera.",
      },
    ],
  }),
  component: LifPage,
});

function LifPage() {
  const byline = useByline();
  const refs = LIF_REFS.map((item) =>
    item.authors === "This laboratory" ? { ...item, authors: byline } : item,
  );

  return (
    <SiteFrame>
      <PageHero kicker="Technique № 02 · Fluorescence" title={<>Laser-induced <em>fluorescence</em>.</>}>
        <span className="quiet">A thin sheet of light slices the flow. A tracer absorbs, re-emits, and an intensifier keeps the glow. </span>
        Not a point — a field.
      </PageHero>

      <section className="section-block veil">
        <SectionHead num="§ 01 — Principle" title={<>From a point to a <em>field</em>.</>} />
        <div className="detail-grid">
          <div className="prose-lab">
            <p>
              A pulsed laser — often a frequency-doubled or quadrupled Nd:YAG — is shaped by cylindrical lenses into a sheet a few hundred micrometres thick and a few centimetres tall. The sheet crosses the flow.
            </p>
            <p>
              A molecule in that sheet takes a photon and gives one back at a longer wavelength. A lens at right angles, a filter that rejects the laser’s own colour, and an intensified camera. The gate is a few nanoseconds. The motion is frozen.
            </p>
            <p>
              Each pixel is proportional to how much tracer is there, how much laser arrived, and a factor that depends on temperature, pressure, and who the neighbours are. Choose the tracer carefully, or divide two pictures taken on different lines, and one quantity remains: mole fraction, mixture fraction, or temperature.
            </p>
            <LifSchematic />
          </div>
          <LifSheet />
        </div>
        <Specs
          cells={[
            { dt: "Excitation", dd: <>Nd:YAG · <em>266 nm</em></> },
            { dt: "A usual tracer", dd: <><em>acetone</em></> },
            { dt: "Camera gate", dd: <>ICCD · <em>10 ns</em></> },
            { dt: "A pixel", dd: <>~ <em>100 μm</em></> },
          ]}
        />
      </section>

      <section className="section-block veil">
        <SectionHead num="§ 02 — The bench" title={<>What sits on the <em>table</em>.</>} />
        <div className="prose-lab">
          <h3>Laser</h3>
          <p>
            A Q-switched Nd:YAG, ten shots a second. The infrared is quadrupled to 266 nm in a pair of crystals, separated, and walked to the table. This is a high-power ultraviolet beam. Eyewear is not optional.
          </p>
          <h3>Sheet</h3>
          <p>
            One cylindrical lens opens the beam into a fan. A spherical lens focuses the other axis. At the jet, the sheet is about 30 mm tall and about 300 μm thick. A pick-off and a photodiode remember the energy of every shot.
          </p>
          <h3>Collection</h3>
          <p>
            A fast ultraviolet lens looks at 90 degrees to the sheet. A long-pass filter cuts everything below about 310 nm, so scattered laser light does not pose as signal. The image lands on a gated intensifier, coupled to a 16-bit camera.
          </p>
          <h3>The quiet work after</h3>
          <p>
            Every raw frame is dark-subtracted, flat-fielded, and divided by that shot’s laser energy. Quantitative pictures also correct for the laser being absorbed on its way across the field, and for quenching — other molecules stealing the energy before it can be re-emitted.
          </p>
        </div>
      </section>

      <section className="section-block veil">
        <SectionHead num="§ 03 — Tracers" title={<>What the photon is asked <em>to find</em>.</>} />
        <div className="prose-lab">
          <h2>
            Acetone — <em>temperature</em>, and mixture
          </h2>
          <p>
            Acetone vapour fluoresces under 266 nm, and the yield falls smoothly as temperature rises. Seed a known amount, calibrate in a cell, and a pixel becomes a temperature. It is also simply a marker of the stream it was mixed into.
          </p>
          <h2>
            NO — a <em>passive scalar</em> in air
          </h2>
          <p>
            Nitric oxide can be excited in the ultraviolet and watched in its γ bands. It travels with air without reacting at these mild conditions, and its fluorescence is well mapped. In a non-reactive mixing layer it answers: where did this stream go?
          </p>
          <h2>
            Toluene — a stand-in for <em>fuel</em>
          </h2>
          <p>
            Toluene follows hydrocarbon vapour. Its glow at 266 nm is strong, its vapour pressure is convenient, and the photophysics are documented. It is the tracer for fuel–air mixing, including the moment before a flame.
          </p>
          <h2>
            In a <em>flame</em>
          </h2>
          <p>
            The same camera is how combustion laboratories photograph a front. OH lights up the hot burned gas. CH sits in a thin sheet where the reaction actually lives. The intensifier’s short gate is what keeps the laser’s answer louder than the flame’s own light. Those images belong in the log, on this page, when you have them.
          </p>
        </div>
      </section>

      <BenchGallery slot="lif" />

      <section className="section-block veil">
        <SectionHead num="§ 04 — Reading" title={<>Further <em>down</em> the beam.</>} />
        <References items={refs} />
      </section>
    </SiteFrame>
  );
}
