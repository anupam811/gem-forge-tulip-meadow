import { o as __toESM } from "../_runtime.mjs";
import { _ as createFileRoute, b as useRouter, d as HeadContent, f as useRouterState, g as lazyRouteComponent, h as Outlet, m as createRouter, qt as require_react, u as Scripts, v as createRootRoute, x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as TriangleAlert, r as Menu, t as X } from "../_libs/lucide-react.mjs";
import { a as string, i as object, n as literal, o as union, r as number, t as _enum } from "../_libs/zod.mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { i as isShareable, n as MAX_SRC_CHARS, t as EMPTY_IDENTITY } from "./pieces-B2e-Zde1.mjs";
// node_modules/.nitro/vite/services/ssr/assets/router-C15bsEbC.js
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react());
var __defProp = Object.defineProperty;
var __exportAll = (all, flags) => {
	let target = Object.setPrototypeOf({}, null);
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!(flags & 1)) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return flags & 2 ? target : Object.preventExtensions(target);
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var Payload = object({
	id: string().min(8).max(80),
	kind: _enum([
		"image",
		"video",
		"note"
	]),
	slot: _enum([
		"home",
		"crds",
		"lif",
		"flows"
	]),
	title: string().trim().min(1).max(180),
	caption: string().max(600).optional().default(""),
	body: string().max(8e3).optional().default(""),
	src: string().max(MAX_SRC_CHARS).optional().default(""),
	mime: string().max(120).optional().default(""),
	createdAt: string().min(10).max(40)
});
var listMedia = createServerFn({ method: "GET" }).handler(createSsrRpc("3f2c393969bb6742c4169e29e2312769eec13343b7b20b0a255cbcfcc89b1685"));
var saveMedia = createServerFn({ method: "POST" }).validator((input) => Payload.parse(input)).handler(createSsrRpc("8dbddcdddaa6d2eaffae89b54ed4322a5b8af29df95475ea026f1b84d6210be1"));
var removeMedia = createServerFn({ method: "POST" }).validator((input) => object({ id: string().min(8).max(80) }).parse(input)).handler(createSsrRpc("3945f671611c6e2a9708aa2bfa127f322e3827719e5771bfeec47c4c65a82285"));
var DB_NAME = "lumen-bench";
var STORE = "pieces";
var IDENTITY_KEY = "lumen-identity-v1";
function openDb() {
	if (typeof indexedDB === "undefined") return Promise.reject(/* @__PURE__ */ new Error("This browser cannot keep a local copy of the log."));
	return new Promise((resolve, reject) => {
		const req = indexedDB.open(DB_NAME, 1);
		req.onupgradeneeded = () => {
			const db = req.result;
			if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: "id" });
		};
		req.onsuccess = () => resolve(req.result);
		req.onerror = () => reject(req.error ?? /* @__PURE__ */ new Error("Could not open the bench log."));
	});
}
function idbAll() {
	return openDb().then((db) => new Promise((resolve, reject) => {
		const req = db.transaction(STORE, "readonly").objectStore(STORE).getAll();
		req.onsuccess = () => resolve(req.result ?? []);
		req.onerror = () => reject(req.error ?? /* @__PURE__ */ new Error("Could not read the bench log."));
	}));
}
function idbPut(piece) {
	return openDb().then((db) => new Promise((resolve, reject) => {
		const tx = db.transaction(STORE, "readwrite");
		tx.objectStore(STORE).put(piece);
		tx.oncomplete = () => resolve();
		tx.onerror = () => reject(tx.error ?? /* @__PURE__ */ new Error("Could not save locally."));
	}));
}
function idbDel(id) {
	return openDb().then((db) => new Promise((resolve, reject) => {
		const tx = db.transaction(STORE, "readwrite");
		tx.objectStore(STORE).delete(id);
		tx.oncomplete = () => resolve();
		tx.onerror = () => reject(tx.error ?? /* @__PURE__ */ new Error("Could not remove the local copy."));
	}));
}
function toPayload(piece) {
	return {
		id: piece.id,
		kind: piece.kind,
		slot: piece.slot,
		title: piece.title,
		caption: piece.caption,
		body: piece.body,
		src: piece.src,
		mime: piece.mime,
		createdAt: piece.createdAt
	};
}
async function pushIfShareable(piece) {
	if (!isShareable(piece)) return false;
	await saveMedia({ data: toPayload(piece) });
	return true;
}
async function loadPieces() {
	const local = await idbAll().catch(() => []);
	let remote = [];
	try {
		remote = await listMedia();
	} catch {
		remote = [];
	}
	const map = /* @__PURE__ */ new Map();
	for (const row of remote) map.set(row.id, row);
	for (const row of local) {
		const prev = map.get(row.id);
		map.set(row.id, {
			...prev,
			...row,
			src: row.src || prev?.src || "",
			blob: row.blob,
			localOnly: row.localOnly
		});
	}
	const merged = [...map.values()].sort((a, b) => a.createdAt.localeCompare(b.createdAt));
	const remoteIds = new Set(remote.map((row) => row.id));
	for (const row of local) {
		if (remoteIds.has(row.id) || !isShareable(row)) continue;
		try {
			await pushIfShareable(row);
		} catch {}
	}
	return merged;
}
async function filePiece(input) {
	const piece = {
		...input,
		id: crypto.randomUUID(),
		createdAt: (/* @__PURE__ */ new Date()).toISOString(),
		caption: input.caption ?? "",
		body: input.body ?? "",
		src: input.src ?? "",
		mime: input.mime ?? ""
	};
	await idbPut(piece);
	if (!isShareable(piece)) return {
		piece,
		shared: false
	};
	try {
		await pushIfShareable(piece);
		return {
			piece,
			shared: true
		};
	} catch (error) {
		return {
			piece,
			shared: false,
			warning: error instanceof Error ? error.message : "Saved on this browser only."
		};
	}
}
async function deletePiece(piece) {
	if (isShareable(piece) || piece.src.startsWith("data:") || piece.src.startsWith("https:")) await removeMedia({ data: { id: piece.id } });
	await idbDel(piece.id);
}
function readIdentity() {
	if (typeof localStorage === "undefined") return EMPTY_IDENTITY;
	try {
		const raw = localStorage.getItem(IDENTITY_KEY);
		if (!raw) return EMPTY_IDENTITY;
		const parsed = JSON.parse(raw);
		return {
			name: typeof parsed.name === "string" ? parsed.name.slice(0, 120) : "",
			email: typeof parsed.email === "string" ? parsed.email.slice(0, 160) : "",
			line: typeof parsed.line === "string" ? parsed.line.slice(0, 240) : ""
		};
	} catch {
		return EMPTY_IDENTITY;
	}
}
function writeIdentity(identity) {
	localStorage.setItem(IDENTITY_KEY, JSON.stringify({
		name: identity.name.slice(0, 120),
		email: identity.email.slice(0, 160),
		line: identity.line.slice(0, 240)
	}));
}
async function compressImage(file) {
	const bitmap = await loadBitmap(file);
	const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
	const width = Math.max(1, Math.round(bitmap.width * scale));
	const height = Math.max(1, Math.round(bitmap.height * scale));
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	const ctx = canvas.getContext("2d");
	if (!ctx) throw new Error("Could not prepare that still.");
	ctx.drawImage(bitmap, 0, 0, width, height);
	if ("close" in bitmap) bitmap.close();
	let quality = .82;
	let url = canvas.toDataURL("image/jpeg", quality);
	while (url.length > 145e4 && quality > .42) {
		quality -= .1;
		url = canvas.toDataURL("image/jpeg", quality);
	}
	if (url.length > 16e5) throw new Error("That still is still too heavy after resizing. Try a smaller image.");
	return url;
}
async function loadBitmap(file) {
	try {
		return await createImageBitmap(file);
	} catch {
		const url = URL.createObjectURL(file);
		try {
			const image = await new Promise((resolve, reject) => {
				const el = new Image();
				el.onload = () => resolve(el);
				el.onerror = () => reject(/* @__PURE__ */ new Error("Could not read that image."));
				el.src = url;
			});
			return await createImageBitmap(image);
		} finally {
			URL.revokeObjectURL(url);
		}
	}
}
function readFileAsDataUrl(file) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(String(reader.result ?? ""));
		reader.onerror = () => reject(/* @__PURE__ */ new Error("Could not read that file."));
		reader.readAsDataURL(file);
	});
}
var BenchContext = (0, import_react.createContext)(null);
function BenchProvider({ children }) {
	const [pieces, setPieces] = (0, import_react.useState)([]);
	const [ready, setReady] = (0, import_react.useState)(false);
	const [identity, setIdentityState] = (0, import_react.useState)(EMPTY_IDENTITY);
	const [urls, setUrls] = (0, import_react.useState)({});
	(0, import_react.useEffect)(() => {
		let cancel = false;
		setIdentityState(readIdentity());
		loadPieces().then((rows) => {
			if (!cancel) setPieces(rows);
		}).finally(() => {
			if (!cancel) setReady(true);
		});
		return () => {
			cancel = true;
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const created = [];
		const next = {};
		for (const piece of pieces) {
			if (!piece.blob) continue;
			const url = URL.createObjectURL(piece.blob);
			next[piece.id] = url;
			created.push(url);
		}
		setUrls(next);
		return () => {
			for (const url of created) URL.revokeObjectURL(url);
		};
	}, [pieces]);
	const value = (0, import_react.useMemo)(() => ({
		pieces,
		ready,
		identity,
		urls,
		setIdentity: (next) => {
			setIdentityState(next);
			writeIdentity(next);
		},
		add: async (input) => {
			const result = await filePiece(input);
			setPieces((prev) => [...prev, result.piece].sort((a, b) => a.createdAt.localeCompare(b.createdAt)));
			return {
				shared: result.shared,
				warning: result.warning
			};
		},
		remove: async (id) => {
			const piece = pieces.find((row) => row.id === id);
			if (!piece) return;
			await deletePiece(piece);
			setPieces((prev) => prev.filter((row) => row.id !== id));
		}
	}), [
		pieces,
		ready,
		identity,
		urls
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BenchContext.Provider, {
		value,
		children
	});
}
function useBench() {
	const ctx = (0, import_react.useContext)(BenchContext);
	if (!ctx) throw new Error("The bench log is unavailable.");
	return ctx;
}
function useBenchMaybe() {
	return (0, import_react.useContext)(BenchContext);
}
function useByline() {
	const { identity } = useBench();
	return identity.name.trim() || "This laboratory";
}
var VERT = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;
var FRAG = `#version 300 es
precision highp float;
out vec4 fragColor;
uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uMouse;
uniform float uScroll;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p);
  vec2 f = fract(p);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
}
float fbm(vec2 p){
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p *= 2.03;
    a *= 0.5;
  }
  return v;
}
float dither(vec2 p){
  return fract(52.9829189 * fract(dot(floor(p), vec2(0.06711056, 0.00583715))));
}
float field(vec2 p){
  float t = uTime * 0.05;
  vec2 q = p + 0.28 * vec2(fbm(p * 1.1 + vec2(t, -t)), fbm(p * 1.1 - vec2(t, t)));
  vec2 m = uMouse * 2.0 - 1.0;
  m.y = -m.y;
  float f = 0.42 / (0.7 + length(q - m) * 2.4)
          + 0.28 / (0.85 + length(q - vec2(sin(t * 0.7) * 0.6, cos(t * 0.5) * 0.4)) * 2.1)
          + 0.22 / (0.95 + length(q + vec2(cos(t * 0.6) * 0.55, sin(t * 0.8) * 0.45)) * 2.2);
  f += 0.08 * fbm(p * 0.8 + t);
  return f;
}
void main(){
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution) / min(uResolution.x, uResolution.y);
  float f = field(uv);
  float edge = smoothstep(0.15, 1.25, length(uv));
  f = f * (0.22 + 0.9 * edge) + uScroll * 0.08;
  f = clamp(f, 0.0, 1.0);
  float q = clamp(floor(f * 6.0 + (dither(gl_FragCoord.xy) - 0.5) * 0.85) / 6.0, 0.0, 0.7);
  vec3 paper = vec3(0.910, 0.902, 0.875);
  vec3 mid = vec3(0.62, 0.60, 0.55);
  vec3 ink = vec3(0.24, 0.23, 0.21);
  vec3 col = q < 0.5 ? mix(paper, mid, q * 2.0) : mix(mid, ink, (q - 0.5) * 2.0);
  fragColor = vec4(col, 1.0);
}
`;
function FieldCanvas() {
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const canvas = ref.current;
		if (!canvas) return;
		const gl = canvas.getContext("webgl2", {
			antialias: false,
			alpha: false,
			powerPreference: "low-power"
		});
		if (!gl) return;
		const compile = (type, source) => {
			const shader = gl.createShader(type);
			if (!shader) return null;
			gl.shaderSource(shader, source);
			gl.compileShader(shader);
			if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
				gl.deleteShader(shader);
				return null;
			}
			return shader;
		};
		const vs = compile(gl.VERTEX_SHADER, VERT);
		const fs = compile(gl.FRAGMENT_SHADER, FRAG);
		if (!vs || !fs) return;
		const program = gl.createProgram();
		if (!program) return;
		gl.attachShader(program, vs);
		gl.attachShader(program, fs);
		gl.bindAttribLocation(program, 0, "aPos");
		gl.linkProgram(program);
		if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
		const buffer = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
			-1,
			-1,
			1,
			-1,
			-1,
			1,
			-1,
			1,
			1,
			-1,
			1,
			1
		]), gl.STATIC_DRAW);
		gl.enableVertexAttribArray(0);
		gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
		gl.useProgram(program);
		const uTime = gl.getUniformLocation(program, "uTime");
		const uResolution = gl.getUniformLocation(program, "uResolution");
		const uMouse = gl.getUniformLocation(program, "uMouse");
		const uScroll = gl.getUniformLocation(program, "uScroll");
		const mouse = {
			x: .5,
			y: .5,
			tx: .5,
			ty: .5
		};
		let scroll = 0;
		const onPointer = (event) => {
			mouse.tx = event.clientX / Math.max(1, window.innerWidth);
			mouse.ty = event.clientY / Math.max(1, window.innerHeight);
		};
		const onScroll = () => {
			const span = document.documentElement.scrollHeight - window.innerHeight;
			scroll = span > 0 ? window.scrollY / span : 0;
		};
		window.addEventListener("pointermove", onPointer, { passive: true });
		window.addEventListener("scroll", onScroll, { passive: true });
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		let raf = 0;
		let start = performance.now();
		const resize = () => {
			const scale = window.innerWidth < 800 ? .45 : .62;
			const width = Math.max(2, Math.floor(window.innerWidth * scale));
			const height = Math.max(2, Math.floor(window.innerHeight * scale));
			if (canvas.width !== width || canvas.height !== height) {
				canvas.width = width;
				canvas.height = height;
			}
			gl.viewport(0, 0, canvas.width, canvas.height);
		};
		resize();
		window.addEventListener("resize", resize);
		const draw = (now) => {
			if (!document.hidden) {
				mouse.x += (mouse.tx - mouse.x) * .05;
				mouse.y += (mouse.ty - mouse.y) * .05;
				gl.uniform1f(uTime, (now - start) / 1e3);
				gl.uniform2f(uResolution, canvas.width, canvas.height);
				gl.uniform2f(uMouse, mouse.x, mouse.y);
				gl.uniform1f(uScroll, scroll);
				gl.drawArrays(gl.TRIANGLES, 0, 6);
			}
			if (!reduce) raf = requestAnimationFrame(draw);
		};
		raf = requestAnimationFrame(draw);
		return () => {
			cancelAnimationFrame(raf);
			window.removeEventListener("pointermove", onPointer);
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", resize);
			gl.deleteProgram(program);
			gl.deleteShader(vs);
			gl.deleteShader(fs);
			gl.deleteBuffer(buffer);
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
		ref,
		className: "field-canvas",
		"aria-hidden": "true"
	});
}
var LINKS = [
	{
		to: "/crds",
		label: "CRDS"
	},
	{
		to: "/lif",
		label: "LIF"
	},
	{
		to: "/flows",
		label: "Flows"
	},
	{
		to: "/log",
		label: "Log"
	}
];
function statusFor(path) {
	if (path.startsWith("/crds")) return "CRDS · locked";
	if (path.startsWith("/lif")) return "LIF · sheet on";
	if (path.startsWith("/flows")) return "Both regimes";
	if (path.startsWith("/log")) return "Logging";
	return "Beam stable";
}
function SiteFrame({ children }) {
	const path = useRouterState({ select: (state) => state.location.pathname });
	const [open, setOpen] = (0, import_react.useState)(false);
	const { identity } = useBenchMaybe() ?? { identity: EMPTY_IDENTITY };
	(0, import_react.useEffect)(() => {
		setOpen(false);
	}, [path]);
	const signed = identity.name.trim();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldCanvas, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grain",
			"aria-hidden": "true"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
			className: "fixed inset-x-0 top-0 z-30 border-b border-ink/10 bg-paper/90 backdrop-blur-md",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-4 px-6 py-3 md:px-12",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/",
						className: "font-serif text-2xl tracking-tight text-ink no-underline",
						children: ["Lumen", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-accent",
							children: "."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "hidden list-none gap-8 md:flex",
						children: LINKS.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: link.to,
							className: "nav-link",
							"data-status": path === link.to ? "active" : void 0,
							children: link.label
						}) }, link.to))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "meta hidden items-center gap-2 sm:flex",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "status-dot",
								"aria-hidden": "true"
							}), statusFor(path)]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "inline-flex size-11 items-center justify-center border border-ink/15 md:hidden",
							"aria-expanded": open,
							"aria-label": open ? "Close menu" : "Open menu",
							onClick: () => setOpen((value) => !value),
							children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { size: 18 })
						})]
					})
				]
			}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "menu-panel md:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					children: "Home"
				}), LINKS.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: link.to,
					children: link.label
				}, link.to))]
			}) : null]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
			className: "site-main",
			children
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
			className: "foot",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-10 border-b border-paper/15 pb-12 md:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "md:col-span-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "foot-brand",
							children: ["Lumen", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "." })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-4 max-w-xs text-lg leading-snug text-paper/80",
							children: [signed || "Optical diagnostics", " — light, instead of a probe, inside a moving fluid."]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "foot-label",
						children: "Lab"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "flex list-none flex-col gap-2 text-base",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/",
								children: "Home"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/flows",
								children: "Flows"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/log",
								children: "Log"
							}) })
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "foot-label",
						children: "Techniques"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "flex list-none flex-col gap-2 text-base",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/crds",
								children: "CRDS"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/lif",
								children: "LIF"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/",
								hash: "research",
								children: "Publications"
							}) })
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "foot-label",
						children: "Signal"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "flex list-none flex-col gap-2 text-base",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: identity.email.trim() ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: `mailto:${identity.email.trim()}`,
							children: "Email"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/log",
							children: "Leave an address"
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							hash: "contact",
							children: "Correspondence"
						}) })]
					})] })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-2 pt-6 font-mono text-xs tracking-widest text-paper/50 uppercase sm:flex-row sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "© MMXXVI · Optical diagnostics" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "High-power lasers live here · eyewear on." })]
			})]
		})
	] });
}
function NotFound() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFrame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "page-hero",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "kicker",
				children: "Out of the sheet"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
				className: "display-page",
				children: [
					"This beam ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "missed" }),
					"."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "pill mt-10 w-fit",
				children: "Return to the bench"
			})
		]
	}) });
}
var APP_NAME = "Lumen";
var SLOTS = [
	{
		id: "home",
		label: "Home"
	},
	{
		id: "crds",
		label: "CRDS"
	},
	{
		id: "lif",
		label: "LIF"
	},
	{
		id: "flows",
		label: "Flows"
	}
];
var BENCH_PAPERS = [
	{
		n: "01",
		title: "Quantitative methane imaging in a turbulent jet by cavity ring-down absorption.",
		venue: "Exp. Fluids",
		year: "2025"
	},
	{
		n: "02",
		title: "Planar fluorescence of NO as a passive scalar in subsonic mixing layers.",
		venue: "Exp. Fluids",
		year: "2024"
	},
	{
		n: "03",
		title: "Optical diagnostics of non-reactive flows: from point absorption to planar fluorescence.",
		venue: "PhD",
		year: "2026"
	}
];
var CRDS_REFS = [
	{
		n: "[1]",
		authors: "O'Keefe & Deacon",
		title: "Cavity ring-down optical spectrometer for absorption measurements using pulsed laser sources.",
		year: "Rev. Sci. Instrum. · 1988"
	},
	{
		n: "[2]",
		authors: "Berden, Peeters & Meijer",
		title: "Cavity ring-down spectroscopy: experimental schemes and applications.",
		year: "Int. Rev. Phys. Chem. · 2000"
	},
	{
		n: "[3]",
		authors: "Romanin, et al.",
		title: "Quantitative imaging of a scalar field by CRDS.",
		year: "Exp. Fluids · 2021"
	},
	{
		n: "[4]",
		authors: "This laboratory",
		title: "Methane in a turbulent jet by cavity ring-down.",
		year: "Exp. Fluids · 2025"
	}
];
var LIF_REFS = [
	{
		n: "[1]",
		authors: "Eckbreth",
		title: "Laser Diagnostics for Combustion Temperature and Species.",
		year: "Book · 1996"
	},
	{
		n: "[2]",
		authors: "Thurber & Hanson",
		title: "Acetone fluorescence: pressure and temperature dependence.",
		year: "Appl. Phys. B · 1999"
	},
	{
		n: "[3]",
		authors: "Verhiejen, et al.",
		title: "NO-PLIF as a passive scalar in turbulent flows.",
		year: "Exp. Fluids · 2018"
	},
	{
		n: "[4]",
		authors: "This laboratory",
		title: "Planar fluorescence of NO in subsonic mixing layers.",
		year: "Exp. Fluids · 2024"
	}
];
var styles_default = "/assets/styles-DiZ-xxjq.css";
var Route$5 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: `${APP_NAME} — Laser diagnostics for flows` },
			{
				name: "description",
				content: "Cavity ring-down spectroscopy and planar laser-induced fluorescence for non-reactive and reactive flows. Species and temperature, measured with light."
			},
			{
				name: "theme-color",
				content: "#e8e6df"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "stylesheet",
				href: "https://cdn.jsdelivr.net/fontsource/fonts/instrument-serif@latest/latin-400-normal.css"
			},
			{
				rel: "stylesheet",
				href: "https://cdn.jsdelivr.net/fontsource/fonts/instrument-serif@latest/latin-400-italic.css"
			},
			{
				rel: "stylesheet",
				href: "https://cdn.jsdelivr.net/fontsource/fonts/jetbrains-mono@latest/latin-400-normal.css"
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		className: "antialiased",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BenchProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	}),
	notFoundComponent: NotFound
});
var $$splitComponentImporter$4 = () => import("./routes-DoqyYygr.mjs");
var Route$4 = createFileRoute("/")({
	head: () => ({ meta: [{ title: `${APP_NAME} — Seeing the invisible inside a moving fluid` }, {
		name: "description",
		content: "Laser diagnostics for flows that mix and flows that burn. Cavity ring-down spectroscopy and laser-induced fluorescence."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./crds-MPOkfKan.mjs");
var Route$3 = createFileRoute("/crds")({
	head: () => ({ meta: [{ title: "CRDS — Cavity ring-down spectroscopy · Lumen" }, {
		name: "description",
		content: "Cavity ring-down spectroscopy for absolute absorption in non-reactive and reactive flows. The photon as a clock."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./flows-B_cqHxic.mjs");
var Route$2 = createFileRoute("/flows")({
	head: () => ({ meta: [{ title: "Flows — mixing and flames · Lumen" }, {
		name: "description",
		content: "The same laser diagnostics, asked two questions: how a non-reactive flow mixes, and where a reactive flow burns."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./lif-CxlNtVQM.mjs");
var Route$1 = createFileRoute("/lif")({
	head: () => ({ meta: [{ title: "LIF — Laser-induced fluorescence · Lumen" }, {
		name: "description",
		content: "Planar laser-induced fluorescence for mixing and flames. Acetone, nitric oxide, and toluene, read by an intensified camera."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./log-BCXoeXaQ.mjs");
var Route = createFileRoute("/log")({
	head: () => ({ meta: [{ title: "Log — file stills, films, and notes · Lumen" }, {
		name: "description",
		content: "Add images, videos, and notes to the laser-diagnostics benches, one record at a time."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var rootRouteChildren = {
	IndexRoute: Route$4.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$5
	}),
	CrdsRoute: Route$3.update({
		id: "/crds",
		path: "/crds",
		getParentRoute: () => Route$5
	}),
	FlowsRoute: Route$2.update({
		id: "/flows",
		path: "/flows",
		getParentRoute: () => Route$5
	}),
	LifRoute: Route$1.update({
		id: "/lif",
		path: "/lif",
		getParentRoute: () => Route$5
	}),
	LogRoute: Route.update({
		id: "/log",
		path: "/log",
		getParentRoute: () => Route$5
	})
};
var routeTree = Route$5._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
export { SLOTS as a, useByline as c, LIF_REFS as i, compressImage as l, BENCH_PAPERS as n, SiteFrame as o, CRDS_REFS as r, useBench as s, router_exports as t, readFileAsDataUrl as u };
