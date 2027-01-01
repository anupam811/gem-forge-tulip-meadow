import { useEffect, useRef, useState } from "react";

type Tracer = "acetone" | "no" | "toluene";

const COPY: Record<Tracer, { label: string; line: string }> = {
  acetone: {
    label: "Acetone",
    line: "Seeded vapour. Under 266 nm it glows, and the glow depends on temperature — one picture can become a temperature field.",
  },
  no: {
    label: "Nitric oxide",
    line: "A little NO rides along as a passive scalar. Where the picture is bright, the marked gas still is.",
  },
  toluene: {
    label: "Toluene",
    line: "A stand-in for fuel vapour. Where it glows, fuel has not yet mixed away.",
  },
};

function shade(signal: number, tracer: Tracer): [number, number, number] {
  const u = Math.min(1, Math.max(0, signal));
  if (tracer === "no") return [10 + u * 30, 16 + u * 210, 28 + u * 110];
  if (tracer === "toluene") return [18 + u * 150, 8 + u * 36, 36 + u * 180];
  return [14 + u * 214, 8 + u * 96, 6 + u * 28];
}

export function LifSheet() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tracerRef = useRef<Tracer>("acetone");
  const [tracer, setTracer] = useState<Tracer>("acetone");
  tracerRef.current = tracer;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;
    const w = 144;
    const h = 192;
    canvas.width = w;
    canvas.height = h;
    const image = ctx.createImageData(w, h);
    let frame = 0;
    let stopped = false;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const hash = (x: number, y: number) => {
      const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
      return n - Math.floor(n);
    };
    const noise = (x: number, y: number) => {
      const xi = Math.floor(x);
      const yi = Math.floor(y);
      const xf = x - xi;
      const yf = y - yi;
      const u = xf * xf * (3 - 2 * xf);
      const v = yf * yf * (3 - 2 * yf);
      const a = hash(xi, yi);
      const b = hash(xi + 1, yi);
      const c = hash(xi, yi + 1);
      const d = hash(xi + 1, yi + 1);
      return a + (b - a) * u + (c - a) * v * (1 - u) + (d - b) * u * v;
    };
    const fbm = (x: number, y: number) => {
      let value = 0;
      let amp = 0.5;
      for (let i = 0; i < 4; i += 1) {
        value += amp * noise(x, y);
        x = x * 2.02 + 1.7;
        y = y * 2.02 + 4.1;
        amp *= 0.5;
      }
      return value;
    };

    const draw = (time: number) => {
      const which = tracerRef.current;
      for (let y = 0; y < h; y += 1) {
        const down = 1 - y / h;
        const radius = 0.075 + 0.46 * down * down;
        const cx = 0.5 + 0.065 * Math.sin(down * 8 + time) + 0.03 * Math.sin(down * 19 - time * 1.3);
        for (let x = 0; x < w; x += 1) {
          const xn = x / w;
          const n = fbm(xn * 3 + time * 0.12, down * 3.1);
          const width = radius * (0.72 + 0.55 * n);
          const core = Math.exp(-(((xn - cx) / width) ** 2));
          let signal = core * (0.45 + 0.7 * n) * (1 - 0.22 * down);
          if (signal < 0.06) signal *= 0.2;
          const [r, g, b] = shade(signal, which);
          const i = (y * w + x) * 4;
          image.data[i] = r;
          image.data[i + 1] = g;
          image.data[i + 2] = b;
          image.data[i + 3] = 255;
        }
      }
      ctx.putImageData(image, 0, 0);
    };

    const loop = () => {
      if (stopped) return;
      frame += 1;
      draw(frame * 0.045);
      if (!reduce) requestAnimationFrame(loop);
    };
    loop();
    return () => {
      stopped = true;
    };
  }, []);

  return (
    <div>
      <div className="lif-screen shot relative">
        <canvas ref={canvasRef} />
        <p className="pointer-events-none absolute top-3 left-3 font-mono text-xs tracking-widest text-paper/80 uppercase">
          ICCD · 10 ns · simulated
        </p>
      </div>
      <div className="seg mt-4" role="group" aria-label="Tracer">
        {(Object.keys(COPY) as Tracer[]).map((key) => (
          <button key={key} type="button" data-on={tracer === key} onClick={() => setTracer(key)}>
            {COPY[key].label}
          </button>
        ))}
      </div>
      <p className="mt-4 text-lg leading-snug text-pretty">{COPY[tracer].line}</p>
      <p className="meta mt-3">A pretend jet, so the camera’s job is obvious. Your own images replace the lesson when you file them.</p>
    </div>
  );
}
