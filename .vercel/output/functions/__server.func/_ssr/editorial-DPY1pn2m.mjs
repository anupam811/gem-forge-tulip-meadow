import { x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/editorial-DPY1pn2m.js
var import_jsx_runtime = require_jsx_runtime();
function SectionHead({ num, title }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "section-head",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "section-num",
			children: num
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "section-title",
			children: title
		})]
	});
}
function PageHero({ kicker, title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "page-hero",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "kicker",
				children: kicker
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "display-page",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "lede mt-8",
				children
			})
		]
	});
}
function Specs({ cells }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
		className: "specs mt-12",
		children: cells.map((cell) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "cell",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: cell.dt }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: cell.dd })]
		}, cell.dt))
	});
}
function References({ items }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "refs",
		children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "ref",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "num",
					children: item.n
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "cite",
					children: [
						item.authors,
						" — ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: item.title })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "year",
					children: item.year
				})
			]
		}, item.n))
	});
}
export { Specs as i, References as n, SectionHead as r, PageHero as t };
