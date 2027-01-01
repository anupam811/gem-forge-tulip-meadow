import { useMemo, useState } from "react";

const C = 299792458;
const LENGTH = 0.5;

function formatUs(seconds: number) {
  const us = seconds * 1e6;
  if (us >= 100) return `${us.toFixed(0)} μs`;
  if (us >= 10) return `${us.toFixed(1)} μs`;
  return `${us.toFixed(2)} μs`;
}

export function Ringdown() {
  const [ppm, setPpm] = useState(30);
  const [alpha, setAlpha] = useState(0.6);

  const model = useMemo(() => {
    const loss = ppm * 1e-6;
    const reflectivity = 1 - loss;
    const tau0 = LENGTH / (C * -Math.log(reflectivity));
    const alphaPerM = alpha * 1e-6 * 100;
    const tau = 1 / (1 / tau0 + C * alphaPerM);
    const pathKm = (C * tau0) / 1000;
    const shorter = Math.max(0, (1 - tau / tau0) * 100);
    const tMax = tau0 * 3.2;
    const steps = 80;
    const empty: string[] = [];
    const gas: string[] = [];
    for (let i = 0; i <= steps; i += 1) {
      const t = (tMax * i) / steps;
      const x = 20 + (t / tMax) * 600;
      const ye = 24 + (1 - Math.exp(-t / tau0)) * 200;
      const yg = 24 + (1 - Math.exp(-t / tau)) * 200;
      empty.push(`${x.toFixed(1)},${ye.toFixed(1)}`);
      gas.push(`${x.toFixed(1)},${yg.toFixed(1)}`);
    }
    return { tau0, tau, pathKm, shorter, empty: empty.join(" "), gas: gas.join(" "), reflectivity };
  }, [ppm, alpha]);

  return (
    <div className="scope">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <p className="font-mono text-xs tracking-widest text-paper/70 uppercase">The scope · empty cavity against gas</p>
        <button
          type="button"
          className="font-mono text-xs tracking-widest text-accent uppercase"
          onClick={() => setAlpha(0)}
        >
          Clear the gas
        </button>
      </div>
      <svg viewBox="0 0 640 250" role="img" aria-label="Ring-down decay. The accent curve dies faster when the gas absorbs.">
        {[0.25, 0.5, 0.75].map((g) => (
          <line key={g} x1="20" x2="620" y1={24 + g * 200} y2={24 + g * 200} stroke="#e8e6df" strokeOpacity="0.12" />
        ))}
        <polyline points={model.empty} fill="none" stroke="#e8e6df" strokeOpacity="0.55" strokeWidth="1.5" />
        <polyline points={model.gas} fill="none" stroke="#c24a1a" strokeWidth="2" />
        <text x="20" y="242" fill="#e8e6df" opacity="0.55" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="11">
          time →
        </text>
        <text x="520" y="18" fill="#e8e6df" opacity="0.55" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="11">
          empty
        </text>
        <text x="572" y="18" fill="#c24a1a" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="11">
          gas
        </text>
      </svg>
      <div className="mt-2 grid gap-2 sm:grid-cols-3">
        <p className="font-serif text-2xl text-paper tabular-nums">
          {formatUs(model.tau0)}
          <span className="mt-1 block font-mono text-xs tracking-widest text-paper/60 uppercase">Empty lifetime</span>
        </p>
        <p className="font-serif text-2xl text-accent tabular-nums">
          {formatUs(model.tau)}
          <span className="mt-1 block font-mono text-xs tracking-widest text-paper/60 uppercase">With the gas</span>
        </p>
        <p className="font-serif text-2xl text-paper tabular-nums">
          {model.pathKm.toFixed(1)} km
          <span className="mt-1 block font-mono text-xs tracking-widest text-paper/60 uppercase">Folded path</span>
        </p>
      </div>
      <div className="mt-4 grid gap-1 sm:grid-cols-2">
        <label className="slider">
          <span>
            Lost per bounce · <b className="tabular-nums">{ppm} ppm</b>
          </span>
          <input
            type="range"
            min={10}
            max={400}
            step={1}
            value={ppm}
            onChange={(event) => setPpm(Number(event.target.value))}
          />
        </label>
        <label className="slider">
          <span>
            Added absorption · <b className="tabular-nums">{alpha.toFixed(2)} × 10⁻⁶ cm⁻¹</b>
          </span>
          <input
            type="range"
            min={0}
            max={4}
            step={0.01}
            value={alpha}
            onChange={(event) => setAlpha(Number(event.target.value))}
          />
        </label>
      </div>
      <p className="mt-3 font-mono text-xs leading-relaxed tracking-wide text-paper/70">
        Mirror reflectivity {model.reflectivity.toFixed(6)}. The gas shortens the lifetime by {model.shorter.toFixed(0)}%.
        The slider is stretched so the eye can see it — the real bench hears changes near 10⁻¹⁰ cm⁻¹, far smaller than this.
      </p>
    </div>
  );
}
