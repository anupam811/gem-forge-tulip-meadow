import { o as __toESM } from "../_runtime.mjs";
import { qt as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as SLOTS, l as compressImage, o as SiteFrame, s as useBench, u as readFileAsDataUrl } from "./router-C15bsEbC.mjs";
import { t as PageHero } from "./editorial-DPY1pn2m.mjs";
import { a as toEmbed, r as isSafeSrc } from "./pieces-B2e-Zde1.mjs";
// node_modules/.nitro/vite/services/ssr/assets/log-BCXoeXaQ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var KIND_LABEL = {
	image: "Still",
	video: "Film",
	note: "Note"
};
function LogPage() {
	const { pieces, ready, identity, setIdentity, urls, add, remove } = useBench();
	const [slot, setSlot] = (0, import_react.useState)("crds");
	const [kind, setKind] = (0, import_react.useState)("image");
	const [title, setTitle] = (0, import_react.useState)("");
	const [caption, setCaption] = (0, import_react.useState)("");
	const [body, setBody] = (0, import_react.useState)("");
	const [url, setUrl] = (0, import_react.useState)("");
	const [file, setFile] = (0, import_react.useState)(null);
	const [preview, setPreview] = (0, import_react.useState)(null);
	const [hot, setHot] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [problem, setProblem] = (0, import_react.useState)(null);
	const [message, setMessage] = (0, import_react.useState)(null);
	const [armed, setArmed] = (0, import_react.useState)(null);
	function takeFile(next) {
		setProblem(null);
		if (next.type.startsWith("image/")) setKind("image");
		else if (next.type.startsWith("video/")) setKind("video");
		else {
			setProblem("Use an image, or a video file.");
			return;
		}
		setFile(next);
		setPreview((prev) => {
			if (prev) URL.revokeObjectURL(prev);
			return next.type.startsWith("image/") ? URL.createObjectURL(next) : null;
		});
	}
	function onDrop(event) {
		event.preventDefault();
		setHot(false);
		const next = event.dataTransfer.files?.[0];
		if (next) takeFile(next);
	}
	async function onSubmit(event) {
		event.preventDefault();
		setProblem(null);
		setMessage(null);
		const name = title.trim();
		if (!name) {
			setProblem("Give the record a title.");
			return;
		}
		setBusy(true);
		try {
			let result;
			if (kind === "note") {
				const text = body.trim();
				if (!text) {
					setProblem("Write the note before filing it.");
					setBusy(false);
					return;
				}
				result = await add({
					kind,
					slot,
					title: name,
					caption: caption.trim(),
					body: text,
					src: "",
					mime: "text/plain"
				});
			} else if (kind === "image") {
				if (!file) {
					setProblem("Choose a still, or drop one here.");
					setBusy(false);
					return;
				}
				const src = await compressImage(file);
				result = await add({
					kind,
					slot,
					title: name,
					caption: caption.trim(),
					body: "",
					src,
					mime: "image/jpeg"
				});
			} else if (file) {
				let src = "";
				if (file.size < 9e5) {
					const data = await readFileAsDataUrl(file);
					if (isSafeSrc(data) && data.startsWith("data:video/")) src = data;
				}
				result = await add({
					kind,
					slot,
					title: name,
					caption: caption.trim(),
					body: "",
					src,
					mime: file.type || "video/mp4",
					blob: src ? void 0 : file,
					localOnly: src === ""
				});
			} else {
				const href = url.trim();
				if (!href.startsWith("https://") || !isSafeSrc(href)) {
					setProblem("Film links need to be https addresses — YouTube, Vimeo, or a direct .mp4.");
					setBusy(false);
					return;
				}
				result = await add({
					kind,
					slot,
					title: name,
					caption: caption.trim(),
					body: "",
					src: href,
					mime: toEmbed(href) ? "text/html" : "video/mp4"
				});
			}
			setTitle("");
			setCaption("");
			setBody("");
			setUrl("");
			setFile(null);
			setPreview((prev) => {
				if (prev) URL.revokeObjectURL(prev);
				return null;
			});
			if (result.warning) setProblem(result.warning);
			else if (kind === "video" && file && !result.shared) setMessage("Playing on this browser. Paste an https link if everyone should see the film.");
			else setMessage(`Filed on ${SLOTS.find((item) => item.id === slot)?.label ?? "the bench"}. It is on that page now.`);
		} catch (error) {
			setProblem(error instanceof Error ? error.message : "Could not file that record.");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteFrame, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageHero, {
		kicker: "The bench log",
		title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			"File it ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "when" }),
			" you have it."
		] }),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "quiet",
			children: "Stills are resized and kept with the site, on the page you choose. "
		}), "Notes too. Films: paste a link so visitors can press play. A large video file plays here, on this browser, until it is hosted."]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "section-block veil",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "detail-grid",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "grid gap-5",
				onSubmit,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "meta mb-2",
							children: "On this browser only"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "meta",
									children: "How the papers are signed"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "ink-input mt-2",
									value: identity.name,
									maxLength: 120,
									autoComplete: "name",
									placeholder: "Your name, when you want it on the citations",
									onChange: (event) => setIdentity({
										...identity,
										name: event.target.value
									})
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "meta",
									children: "Correspondence"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "ink-input mt-2",
									type: "email",
									inputMode: "email",
									value: identity.email,
									maxLength: 160,
									autoComplete: "email",
									placeholder: "name@lab.edu",
									onChange: (event) => setIdentity({
										...identity,
										email: event.target.value
									})
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "meta",
									children: "One line on the home page"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "ink-input mt-2",
									value: identity.line,
									maxLength: 240,
									placeholder: "Optional — shown above the contact button",
									onChange: (event) => setIdentity({
										...identity,
										line: event.target.value
									})
								})] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "meta mt-3",
							children: "Name, email, and that line stay in this browser. They are not published. Ask in the chat when they should be signed on the public site."
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "meta mb-2",
						children: "Where it belongs"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "seg",
						role: "group",
						"aria-label": "Page",
						children: SLOTS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"data-on": slot === item.id,
							onClick: () => setSlot(item.id),
							children: item.label
						}, item.id))
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "meta mb-2",
						children: "What it is"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "seg",
						role: "group",
						"aria-label": "Kind of record",
						children: Object.keys(KIND_LABEL).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"data-on": kind === item,
							onClick: () => setKind(item),
							children: KIND_LABEL[item]
						}, item))
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "meta",
						children: "Title"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: "ink-input mt-2",
						value: title,
						maxLength: 180,
						onChange: (event) => setTitle(event.target.value),
						placeholder: "Methane jet, x/D = 10"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "meta",
						children: "Caption"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: "ink-input mt-2",
						value: caption,
						maxLength: 600,
						onChange: (event) => setCaption(event.target.value),
						placeholder: "What a visitor should notice"
					})] }),
					kind === "note" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "meta",
						children: "The note"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						className: "ink-input mt-2",
						value: body,
						maxLength: 8e3,
						onChange: (event) => setBody(event.target.value),
						placeholder: "A paragraph the page should carry."
					})] }) : null,
					kind === "video" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "meta",
						children: "Https link"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: "ink-input mt-2",
						value: url,
						inputMode: "url",
						placeholder: "https://…",
						onChange: (event) => setUrl(event.target.value)
					})] }) : null,
					kind !== "note" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "drop",
						"data-hot": hot,
						onDragOver: (event) => {
							event.preventDefault();
							setHot(true);
						},
						onDragLeave: () => setHot(false),
						onDrop,
						children: [
							preview ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: preview,
								alt: "",
								className: "mb-3 max-h-40 object-contain"
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-serif text-xl",
								children: file ? file.name : kind === "image" ? "Drop a still" : "Or drop a video file"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "pill ghost mt-2",
								children: ["Choose a file", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "sr-only",
									type: "file",
									accept: kind === "video" ? "video/mp4,video/webm,video/*" : "image/*",
									onChange: (event) => {
										const next = event.target.files?.[0];
										if (next) takeFile(next);
										event.target.value = "";
									}
								})]
							})
						]
					}) : null,
					problem ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "warn",
						children: problem
					}) : null,
					message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "ok",
						children: message
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "pill w-fit",
						type: "submit",
						disabled: busy,
						children: busy ? "Filing…" : "File on the bench"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "meta mb-4",
				children: ready ? `${pieces.length} filed` : "Opening the log…"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [pieces.length === 0 && ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "lede",
				children: "The log is empty. The first still you file will show on the page you picked."
			}) : null, [...pieces].reverse().map((piece) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogRow, {
				piece,
				src: urls[piece.id] || piece.src,
				armed: armed === piece.id,
				onArm: () => setArmed(piece.id),
				onCancel: () => setArmed(null),
				onRemove: async () => {
					setProblem(null);
					try {
						await remove(piece.id);
						setArmed(null);
					} catch (error) {
						setProblem(error instanceof Error ? error.message : "Could not remove that record.");
					}
				}
			}, piece.id))] })] })]
		})
	})] });
}
function LogRow({ piece, src, armed, onArm, onCancel, onRemove }) {
	const where = SLOTS.find((item) => item.id === piece.slot)?.label ?? piece.slot;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "log-row",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex h-16 w-20 items-center justify-center bg-ink text-paper",
				children: [piece.kind === "image" && src ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src,
					alt: "",
					className: "h-16 w-20 object-cover"
				}) : null, piece.kind !== "image" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "meta text-paper/70",
					children: KIND_LABEL[piece.kind]
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-serif text-xl leading-tight",
					children: piece.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "meta mt-1",
					children: [
						where,
						piece.localOnly ? " · this browser" : "",
						piece.caption ? ` · ${piece.caption}` : ""
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-2",
				children: armed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "pill",
					onClick: onRemove,
					children: "Confirm"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "pill ghost",
					onClick: onCancel,
					children: "Keep"
				})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "pill ghost",
					onClick: onArm,
					children: "Remove"
				})
			})
		]
	});
}
export { LogPage as component };
