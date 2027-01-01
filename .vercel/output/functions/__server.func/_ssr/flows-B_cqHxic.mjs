import { o as __toESM } from "../_runtime.mjs";
import { qt as require_react, x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as BenchGallery } from "./bench-gallery-B3v782Vf.mjs";
import { r as SectionHead, t as PageHero } from "./editorial-DPY1pn2m.mjs";
import { o as SiteFrame } from "./router-C15bsEbC.mjs";
// node_modules/.nitro/vite/services/ssr/assets/flows-B_cqHxic.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ROWS = [
	{
		label: "The question",
		quiet: "Where did the marked gas go?",
		burn: "Where is the reaction, and what did it leave behind?"
	},
	{
		label: "What glows or absorbs",
		quiet: "A tracer we added — methane, acetone, NO, toluene.",
		burn: "Often a radical or a product the chemistry made — OH, CH, CO, NO."
	},
	{
		label: "The enemy of the picture",
		quiet: "Laser noise, drift, a dirty window.",
		burn: "The flame’s own light, quenching, and a beam bent by heat."
	}
];
function FlowsPage() {
	const [regime, setRegime] = (0, import_react.useState)("quiet");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteFrame, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageHero, {
			kicker: "Both regimes",
			title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				"Mixing. ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Or" }),
				" burning."
			] }),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "quiet",
				children: "The photon does not care whether the gas is on its way to a flame. "
			}), "It cares what a molecule does with it. The question changes. The benches do not."]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "section-block veil",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
					num: "§ 01 — Two questions",
					title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Same light. ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Different ask." })] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "seg mb-8",
					role: "group",
					"aria-label": "Flow regime",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"data-on": regime === "quiet",
						onClick: () => setRegime("quiet"),
						children: "Non-reactive"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"data-on": regime === "burn",
						onClick: () => setRegime("burn"),
						children: "Reactive"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "split-cards",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						"data-dim": regime === "burn" ? "true" : void 0,
						className: regime === "burn" ? "opacity-60" : void 0,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Non-reactive · the gas is a passenger" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 font-serif text-3xl leading-tight text-balance",
								children: "It mixes. It does not burn."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-lg leading-snug text-pretty",
								children: "Methane diluted in nitrogen, acetone vapour, a trace of nitric oxide — released into air. The molecule is there to report where its stream went, how sharp the interface is, and sometimes how warm a flow is when chemistry is not the point."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-lg leading-snug text-pretty",
								children: "Ring-down gives an absolute number at one station. Fluorescence gives the shape of the whole field. Together they test mixing models without a calibration argument."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/crds",
								className: "enter",
								children: "The absorption bench"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: regime === "quiet" ? "opacity-60" : void 0,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Reactive · the gas is a reactant" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 font-serif text-3xl leading-tight text-balance",
								children: "New molecules appear that we did not seed."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-lg leading-snug text-pretty",
								children: "OH traces hot burned gas. CH sits in the thin sheet where the reaction lives. CO tells you carbon is finishing its work. The laser is tuned to one of them, and the camera is gated so the flame’s glow does not drown the answer."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-lg leading-snug text-pretty",
								children: "The benches on this site were built for non-reactive flows. The same optics are how reactive flows are read. File those stills and films — they collect on this page."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/lif",
								className: "enter",
								children: "The fluorescence bench"
							})
						]
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "section-block veil",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
					num: "§ 02 — Side by side",
					title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						"What changes, ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "what does not" }),
						"."
					] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "specs",
					children: ROWS.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "cell span-all",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: row.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
							className: "grid gap-3 md:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Quiet. " }), row.quiet] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Burning. " }), row.burn] })]
						})]
					}, row.label))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "lede mt-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "quiet",
						children: "What does not change: "
					}), "no probe in the stream, a laser with a chosen colour, and a refusal to believe raw brightness until time or a second picture has checked it."]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BenchGallery, { slot: "flows" })
	] });
}
export { FlowsPage as component };
