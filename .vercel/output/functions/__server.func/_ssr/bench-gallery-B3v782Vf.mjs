import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as SectionHead } from "./editorial-DPY1pn2m.mjs";
import { s as useBench } from "./router-C15bsEbC.mjs";
import { a as toEmbed } from "./pieces-B2e-Zde1.mjs";
// node_modules/.nitro/vite/services/ssr/assets/bench-gallery-B3v782Vf.js
var import_jsx_runtime = require_jsx_runtime();
var TITLES = {
	home: "Home",
	crds: "CRDS",
	lif: "LIF",
	flows: "Flows"
};
function viewSrc(piece, urls) {
	return urls[piece.id] || piece.src;
}
function Film({ src, title }) {
	const embed = toEmbed(src);
	if (embed) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
		src: embed,
		title,
		allow: "fullscreen; picture-in-picture",
		allowFullScreen: true
	});
	if (src.startsWith("blob:") || src.startsWith("data:video/") || /\.(mp4|webm|ogg)(\?|#|$)/i.test(src)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
		src,
		controls: true,
		playsInline: true,
		preload: "metadata"
	});
	if (src.startsWith("https://")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		className: "enter",
		href: src,
		target: "_blank",
		rel: "noreferrer",
		children: "Open the film"
	});
	return null;
}
function PieceView({ piece, src }) {
	if (piece.kind === "note") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", {
		className: "note-card",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: piece.body || piece.caption }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
			className: "mt-4 font-mono text-xs tracking-widest text-muted",
			children: piece.title
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
		className: "shot",
		children: [
			piece.kind === "image" && (src.startsWith("data:image/") || src.startsWith("https://") || src.startsWith("blob:")) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src,
				alt: piece.title
			}) : null,
			piece.kind === "video" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Film, {
				src,
				title: piece.title
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", { children: [
				piece.title,
				piece.caption ? ` — ${piece.caption}` : "",
				piece.localOnly ? " — this browser only" : ""
			] })
		]
	});
}
function BenchGallery({ slot }) {
	const { pieces, ready, urls } = useBench();
	if (!ready) return null;
	const rows = pieces.filter((piece) => piece.slot === slot);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "section-block veil",
		id: "from-the-bench",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
				num: "§ — From the bench",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					"Filed under ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: TITLES[slot] }),
					"."
				] })
			}),
			rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "lede",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "quiet",
					children: "Nothing filed here yet. "
				}), "Stills, films, and notes you add in the log land on this page."]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-6 md:grid-cols-2",
				children: rows.map((piece) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PieceView, {
					piece,
					src: viewSrc(piece, urls)
				}, piece.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/log",
				className: "enter mt-8",
				children: rows.length === 0 ? "Open the log" : "Add another"
			})
		]
	});
}
export { BenchGallery as t };
