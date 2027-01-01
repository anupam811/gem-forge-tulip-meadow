import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as useByline, n as BENCH_PAPERS, o as SiteFrame, s as useBench } from "./router-C15bsEbC.mjs";
import { t as BenchGallery } from "./bench-gallery-B3v782Vf.mjs";
import { r as SectionHead } from "./editorial-DPY1pn2m.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-DoqyYygr.js
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	const byline = useByline();
	const { identity } = useBench();
	const email = identity.email.trim();
	const line = identity.line.trim();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteFrame, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "hero",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hero-meta",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Optical diagnostics · non-reactive and reactive flows" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "CRDS · LIF" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "display-hero",
					children: [
						"Seeing the ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "invisible" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						"inside a moving",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						"fluid."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hero-bottom",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "lede",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "quiet",
									children: "Laser spectroscopy for the quiet science of mixing, and for flames — "
								}),
								"species and temperature, measured without a probe in the stream.",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "quiet",
									children: "Two techniques. One rule: let light do the work."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "meta flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block h-px w-8 bg-muted" }), "Scroll to descend"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "meta md:text-right",
							children: [
								"MMXXVI",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"Point · and field"
							]
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "section-block veil",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
				num: "§ 01 — How to read a flow",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					"Three questions for ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "one photon" }),
					"."
				] })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "beats",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "beat",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "meta",
								children: "01"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Send light in" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-lg leading-snug text-pretty",
								children: "A short pulse, or a sheet thin as a page. Nothing solid enters the flow — no wire, no pitot, no disturbance worth counting."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "beat",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "meta",
								children: "02"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Keep one answer" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-lg leading-snug text-pretty",
								children: "A molecule can swallow the photon, or take it and give a redder one back. Everything else — scatter, flame glow, laser flicker — is refused."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "beat",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "meta",
								children: "03"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Time, or a picture" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-lg leading-snug text-pretty",
								children: "Ring-down times how fast the light dies. Fluorescence photographs where it was reborn. A number at a point, or a whole field."
							})
						]
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "section-block veil",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
					num: "§ 02 — Techniques",
					title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						"Two benches. ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Enter" }),
						" either one."
					] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "method-cards",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/crds",
						className: "method-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "meta text-accent",
								children: "Technique № 01 · Absorption"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "card-title",
								children: [
									"Cavity ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "ring-down" }),
									" spectroscopy"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "card-copy",
								children: "Trap a pulse between two mirrors. Measure the time it takes to die. That decay is the absorption — free of laser noise, free of drift. A point. Absolute."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "enter",
								children: "Enter the CRDS bench"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/lif",
						className: "method-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "meta text-accent",
								children: "Technique № 02 · Fluorescence"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "card-title",
								children: ["Laser-induced ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "fluorescence" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "card-copy",
								children: "A thin sheet slices the flow. A tracer absorbs, re-emits, and an intensifier keeps the glow, pixel by pixel. Not a point — a field of mixing or of flame."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "enter",
								children: "Enter the LIF bench"
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "lede mt-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "quiet",
							children: "Speed is a different question of the light — particles, or molecules tagged and watched as they move. "
						}),
						"These benches answer composition and temperature.",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/flows",
							className: "text-accent",
							children: "The jet that only mixes, and the one that burns."
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "section-block veil",
			id: "research",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
				num: "§ 03 — Research",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					"Selected ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "work" }),
					" from the bench."
				] })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "refs",
				children: BENCH_PAPERS.map((paper) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "ref",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "num",
							children: ["№ ", paper.n]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "cite",
							children: [
								byline,
								" — ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: paper.title })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "year",
							children: [
								paper.venue,
								" · ",
								paper.year
							]
						})
					]
				}, paper.n))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BenchGallery, { slot: "home" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "section-block veil",
			id: "contact",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "section-num",
					children: "§ 04 — Correspondence"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "display-page mt-6",
					children: [
						"Let us ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "illuminate" }),
						" the next flow."
					]
				}),
				line ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "lede mt-6",
					children: line
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-wrap gap-3",
					children: [email ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "pill",
						href: `mailto:${email}`,
						children: "Write to the bench"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/log",
						className: "pill",
						children: "Write to the bench"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/log",
						className: "pill ghost",
						children: "File a still or a film"
					})]
				})
			]
		})
	] });
}
export { Home as component };
