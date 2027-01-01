import { o as __toESM } from "../_runtime.mjs";
import { c as useByline, o as SiteFrame, r as CRDS_REFS } from "./router-C15bsEbC.mjs";
import { t as BenchGallery } from "./bench-gallery-B3v782Vf.mjs";
import { i as Specs, n as References, r as SectionHead, t as PageHero } from "./editorial-DPY1pn2m.mjs";
import { qt as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as CrdsSchematic } from "./schematics-NA7yzh_x.mjs";
// node_modules/.nitro/vite/services/ssr/assets/crds-MPOkfKan.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var C = 299792458;
var LENGTH = .5;
function formatUs(seconds) {
	const us = seconds * 1e6;
	if (us >= 100) return `${us.toFixed(0)} μs`;
	if (us >= 10) return `${us.toFixed(1)} μs`;
	return `${us.toFixed(2)} μs`;
}
function Ringdown() {
	const [ppm, setPpm] = (0, import_react.useState)(30);
	const [alpha, setAlpha] = (0, import_react.useState)(.6);
	const model = (0, import_react.useMemo)(() => {
		const reflectivity = 1 - ppm * 1e-6;
		const tau0 = LENGTH / (C * -Math.log(reflectivity));
		const alphaPerM = alpha * 1e-6 * 100;
		const tau = 1 / (1 / tau0 + C * alphaPerM);
		const pathKm = C * tau0 / 1e3;
		const shorter = Math.max(0, (1 - tau / tau0) * 100);
		const tMax = tau0 * 3.2;
		const steps = 80;
		const empty = [];
		const gas = [];
		for (let i = 0; i <= steps; i += 1) {
			const t = tMax * i / steps;
			const x = 20 + t / tMax * 600;
			const ye = 24 + (1 - Math.exp(-t / tau0)) * 200;
			const yg = 24 + (1 - Math.exp(-t / tau)) * 200;
			empty.push(`${x.toFixed(1)},${ye.toFixed(1)}`);
			gas.push(`${x.toFixed(1)},${yg.toFixed(1)}`);
		}
		return {
			tau0,
			tau,
			pathKm,
			shorter,
			empty: empty.join(" "),
			gas: gas.join(" "),
			reflectivity
		};
	}, [ppm, alpha]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "scope",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-xs tracking-widest text-paper/70 uppercase",
					children: "The scope · empty cavity against gas"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "font-mono text-xs tracking-widest text-accent uppercase",
					onClick: () => setAlpha(0),
					children: "Clear the gas"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 640 250",
				role: "img",
				"aria-label": "Ring-down decay. The accent curve dies faster when the gas absorbs.",
				children: [
					[
						.25,
						.5,
						.75
					].map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
						x1: "20",
						x2: "620",
						y1: 24 + g * 200,
						y2: 24 + g * 200,
						stroke: "#e8e6df",
						strokeOpacity: "0.12"
					}, g)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", {
						points: model.empty,
						fill: "none",
						stroke: "#e8e6df",
						strokeOpacity: "0.55",
						strokeWidth: "1.5"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", {
						points: model.gas,
						fill: "none",
						stroke: "#c24a1a",
						strokeWidth: "2"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
						x: "20",
						y: "242",
						fill: "#e8e6df",
						opacity: "0.55",
						fontFamily: "JetBrains Mono, ui-monospace, monospace",
						fontSize: "11",
						children: "time →"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
						x: "520",
						y: "18",
						fill: "#e8e6df",
						opacity: "0.55",
						fontFamily: "JetBrains Mono, ui-monospace, monospace",
						fontSize: "11",
						children: "empty"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
						x: "572",
						y: "18",
						fill: "#c24a1a",
						fontFamily: "JetBrains Mono, ui-monospace, monospace",
						fontSize: "11",
						children: "gas"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2 grid gap-2 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-serif text-2xl text-paper tabular-nums",
						children: [formatUs(model.tau0), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block font-mono text-xs tracking-widest text-paper/60 uppercase",
							children: "Empty lifetime"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-serif text-2xl text-accent tabular-nums",
						children: [formatUs(model.tau), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block font-mono text-xs tracking-widest text-paper/60 uppercase",
							children: "With the gas"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-serif text-2xl text-paper tabular-nums",
						children: [
							model.pathKm.toFixed(1),
							" km",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block font-mono text-xs tracking-widest text-paper/60 uppercase",
								children: "Folded path"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid gap-1 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "slider",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Lost per bounce · ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", {
						className: "tabular-nums",
						children: [ppm, " ppm"]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "range",
						min: 10,
						max: 400,
						step: 1,
						value: ppm,
						onChange: (event) => setPpm(Number(event.target.value))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "slider",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Added absorption · ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", {
						className: "tabular-nums",
						children: [alpha.toFixed(2), " × 10⁻⁶ cm⁻¹"]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "range",
						min: 0,
						max: 4,
						step: .01,
						value: alpha,
						onChange: (event) => setAlpha(Number(event.target.value))
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 font-mono text-xs leading-relaxed tracking-wide text-paper/70",
				children: [
					"Mirror reflectivity ",
					model.reflectivity.toFixed(6),
					". The gas shortens the lifetime by ",
					model.shorter.toFixed(0),
					"%. The slider is stretched so the eye can see it — the real bench hears changes near 10⁻¹⁰ cm⁻¹, far smaller than this."
				]
			})
		]
	});
}
function CrdsPage() {
	const byline = useByline();
	const refs = CRDS_REFS.map((item) => item.authors === "This laboratory" ? {
		...item,
		authors: byline
	} : item);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteFrame, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageHero, {
			kicker: "Technique № 01 · Absorption",
			title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				"Cavity ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "ring-down" }),
				" spectroscopy."
			] }),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "quiet",
				children: "Measure not how bright the light is, but how long it takes to disappear. "
			}), "A pulse trapped between two mirrors decays at a rate set by the gas — and by almost nothing else."]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "section-block veil",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
					num: "§ 01 — Principle",
					title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						"The photon ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "as a clock" }),
						"."
					] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "detail-grid",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "prose-lab",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A short pulse is sent into a cavity of two highly reflective mirrors. Inside, it bounces tens of thousands of times. A cell half a metre long behaves like a path of many kilometres." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Each pass, the gas absorbs a little, and a little leaks through the mirror. We record only the leak, and watch it fade. The intensity is a pure exponential:" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "equation",
								children: "I(t) = I₀ · exp(−t / τ)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The lifetime τ holds the mirror loss and the absorption together. Measure it with the gas, and again without, and the absorption falls out — without ever trusting the laser’s power, the detector’s gain, or a dirty window." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "In a non-reactive jet that absorption is a passive scalar: methane, diluted, telling you where the marked gas went. In a flame the same clock can count a molecule the chemistry itself made. The layout does not change. The laser line does." })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrdsSchematic, {})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Specs, { cells: [
					{
						dt: "Sensitivity",
						dd: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							"α ~ ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "10⁻¹⁰" }),
							" cm⁻¹"
						] })
					},
					{
						dt: "Folded path",
						dd: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["~ ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "20 km" })] })
					},
					{
						dt: "A single decay",
						dd: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["≤ ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "100 μs" })] })
					},
					{
						dt: "A typical line",
						dd: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "1.65 μm" }), " · CH₄"] })
					}
				] })
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "section-block veil",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
				num: "§ 02 — Try the clock",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					"Make the light ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "die faster" }),
					"."
				] })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "detail-grid",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "prose-lab",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A better mirror holds the pulse longer, so the folded path grows and tiny absorptions have time to matter. Add a gas that absorbs, and the lifetime shortens. That shortening is the measurement." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Drag either slider. The pale trace is the empty cavity. The ember trace is the same cavity with absorption added. Nothing here is a stored experiment — it is the equation, drawn so the idea is visible." })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ringdown, {})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "section-block veil",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
				num: "§ 03 — The bench",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					"What sits on the ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "table" }),
					"."
				] })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "prose-lab",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Source" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A distributed-feedback diode, tuned onto one line of methane near 1.65 μm. The linewidth sits below 10 MHz. Current and temperature hold it there. An external gate lets it flash for a few nanoseconds, then go dark." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Cavity" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Two concave mirrors, reflectivity above 0.9995, about 50 cm apart on a rigid spacer. The spacer is the instrument: its thermal quiet is the baseline. Around it, a sealed cell, anti-reflection windows, and ports for the flow." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Detection" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A fast infrared photodiode behind the output mirror, digitised quickly enough that one ring-down is over in tens of microseconds. A few hundred decays are averaged at each wavelength until the noise floor is the story, not the laser." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Where it points" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Here the cavity is not a trace-gas alarm. It is a quantitative probe of mixing. Methane in nitrogen, into a co-flow of air, gives an absolute mole fraction with no calibration curve to argue about. The same mirrors, another laser, reach CO, CO₂, water, or — with a quantum-cascade source — NO. In the wider literature the same idea has counted radicals inside flames. That chapter can grow on this page as the films are filed." })
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BenchGallery, { slot: "crds" }),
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
export { CrdsPage as component };
