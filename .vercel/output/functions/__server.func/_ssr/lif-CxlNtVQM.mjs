import { o as __toESM } from "../_runtime.mjs";
import { c as useByline, i as LIF_REFS, o as SiteFrame } from "./router-C15bsEbC.mjs";
import { t as BenchGallery } from "./bench-gallery-B3v782Vf.mjs";
import { i as Specs, n as References, r as SectionHead, t as PageHero } from "./editorial-DPY1pn2m.mjs";
import { qt as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as LifSchematic } from "./schematics-NA7yzh_x.mjs";
// node_modules/.nitro/vite/services/ssr/assets/lif-CxlNtVQM.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var COPY = {
	acetone: {
		label: "Acetone",
		line: "Seeded vapour. Under 266 nm it glows, and the glow depends on temperature — one picture can become a temperature field."
	},
	no: {
		label: "Nitric oxide",
		line: "A little NO rides along as a passive scalar. Where the picture is bright, the marked gas still is."
	},
	toluene: {
		label: "Toluene",
		line: "A stand-in for fuel vapour. Where it glows, fuel has not yet mixed away."
	}
};
function shade(signal, tracer) {
	const u = Math.min(1, Math.max(0, signal));
	if (tracer === "no") return [
		10 + u * 30,
		16 + u * 210,
		28 + u * 110
	];
	if (tracer === "toluene") return [
		18 + u * 150,
		8 + u * 36,
		36 + u * 180
	];
	return [
		14 + u * 214,
		8 + u * 96,
		6 + u * 28
	];
}
function LifSheet() {
	const canvasRef = (0, import_react.useRef)(null);
	const tracerRef = (0, import_react.useRef)("acetone");
	const [tracer, setTracer] = (0, import_react.useState)("acetone");
	tracerRef.current = tracer;
	(0, import_react.useEffect)(() => {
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
		const hash = (x, y) => {
			const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
			return n - Math.floor(n);
		};
		const noise = (x, y) => {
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
		const fbm = (x, y) => {
			let value = 0;
			let amp = .5;
			for (let i = 0; i < 4; i += 1) {
				value += amp * noise(x, y);
				x = x * 2.02 + 1.7;
				y = y * 2.02 + 4.1;
				amp *= .5;
			}
			return value;
		};
		const draw = (time) => {
			const which = tracerRef.current;
			for (let y = 0; y < h; y += 1) {
				const down = 1 - y / h;
				const radius = .075 + .46 * down * down;
				const cx = .5 + .065 * Math.sin(down * 8 + time) + .03 * Math.sin(down * 19 - time * 1.3);
				for (let x = 0; x < w; x += 1) {
					const xn = x / w;
					const n = fbm(xn * 3 + time * .12, down * 3.1);
					const width = radius * (.72 + .55 * n);
					let signal = Math.exp(-(((xn - cx) / width) ** 2)) * (.45 + .7 * n) * (1 - .22 * down);
					if (signal < .06) signal *= .2;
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
			draw(frame * .045);
			if (!reduce) requestAnimationFrame(loop);
		};
		loop();
		return () => {
			stopped = true;
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "lif-screen shot relative",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", { ref: canvasRef }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "pointer-events-none absolute top-3 left-3 font-mono text-xs tracking-widest text-paper/80 uppercase",
				children: "ICCD · 10 ns · simulated"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "seg mt-4",
			role: "group",
			"aria-label": "Tracer",
			children: Object.keys(COPY).map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"data-on": tracer === key,
				onClick: () => setTracer(key),
				children: COPY[key].label
			}, key))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-lg leading-snug text-pretty",
			children: COPY[tracer].line
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "meta mt-3",
			children: "A pretend jet, so the camera’s job is obvious. Your own images replace the lesson when you file them."
		})
	] });
}
function LifPage() {
	const byline = useByline();
	const refs = LIF_REFS.map((item) => item.authors === "This laboratory" ? {
		...item,
		authors: byline
	} : item);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteFrame, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageHero, {
			kicker: "Technique № 02 · Fluorescence",
			title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				"Laser-induced ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "fluorescence" }),
				"."
			] }),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "quiet",
				children: "A thin sheet of light slices the flow. A tracer absorbs, re-emits, and an intensifier keeps the glow. "
			}), "Not a point — a field."]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "section-block veil",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
					num: "§ 01 — Principle",
					title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						"From a point to a ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "field" }),
						"."
					] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "detail-grid",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "prose-lab",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A pulsed laser — often a frequency-doubled or quadrupled Nd:YAG — is shaped by cylindrical lenses into a sheet a few hundred micrometres thick and a few centimetres tall. The sheet crosses the flow." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A molecule in that sheet takes a photon and gives one back at a longer wavelength. A lens at right angles, a filter that rejects the laser’s own colour, and an intensified camera. The gate is a few nanoseconds. The motion is frozen." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Each pixel is proportional to how much tracer is there, how much laser arrived, and a factor that depends on temperature, pressure, and who the neighbours are. Choose the tracer carefully, or divide two pictures taken on different lines, and one quantity remains: mole fraction, mixture fraction, or temperature." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LifSchematic, {})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LifSheet, {})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Specs, { cells: [
					{
						dt: "Excitation",
						dd: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Nd:YAG · ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "266 nm" })] })
					},
					{
						dt: "A usual tracer",
						dd: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "acetone" }) })
					},
					{
						dt: "Camera gate",
						dd: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["ICCD · ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "10 ns" })] })
					},
					{
						dt: "A pixel",
						dd: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["~ ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "100 μm" })] })
					}
				] })
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "section-block veil",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
				num: "§ 02 — The bench",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					"What sits on the ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "table" }),
					"."
				] })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "prose-lab",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Laser" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A Q-switched Nd:YAG, ten shots a second. The infrared is quadrupled to 266 nm in a pair of crystals, separated, and walked to the table. This is a high-power ultraviolet beam. Eyewear is not optional." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Sheet" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "One cylindrical lens opens the beam into a fan. A spherical lens focuses the other axis. At the jet, the sheet is about 30 mm tall and about 300 μm thick. A pick-off and a photodiode remember the energy of every shot." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Collection" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A fast ultraviolet lens looks at 90 degrees to the sheet. A long-pass filter cuts everything below about 310 nm, so scattered laser light does not pose as signal. The image lands on a gated intensifier, coupled to a 16-bit camera." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "The quiet work after" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Every raw frame is dark-subtracted, flat-fielded, and divided by that shot’s laser energy. Quantitative pictures also correct for the laser being absorbed on its way across the field, and for quenching — other molecules stealing the energy before it can be re-emitted." })
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "section-block veil",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
				num: "§ 03 — Tracers",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					"What the photon is asked ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "to find" }),
					"."
				] })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "prose-lab",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
						"Acetone — ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "temperature" }),
						", and mixture"
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Acetone vapour fluoresces under 266 nm, and the yield falls smoothly as temperature rises. Seed a known amount, calibrate in a cell, and a pixel becomes a temperature. It is also simply a marker of the stream it was mixed into." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
						"NO — a ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "passive scalar" }),
						" in air"
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Nitric oxide can be excited in the ultraviolet and watched in its γ bands. It travels with air without reacting at these mild conditions, and its fluorescence is well mapped. In a non-reactive mixing layer it answers: where did this stream go?" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: ["Toluene — a stand-in for ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "fuel" })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Toluene follows hydrocarbon vapour. Its glow at 266 nm is strong, its vapour pressure is convenient, and the photophysics are documented. It is the tracer for fuel–air mixing, including the moment before a flame." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: ["In a ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "flame" })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The same camera is how combustion laboratories photograph a front. OH lights up the hot burned gas. CH sits in a thin sheet where the reaction actually lives. The intensifier’s short gate is what keeps the laser’s answer louder than the flame’s own light. Those images belong in the log, on this page, when you have them." })
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BenchGallery, { slot: "lif" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "section-block veil",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
				num: "§ 04 — Reading",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					"Further ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "down" }),
					" the beam."
				] })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(References, { items: refs })]
		})
	] });
}
export { LifPage as component };
