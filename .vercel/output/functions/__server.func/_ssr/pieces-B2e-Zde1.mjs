// node_modules/.nitro/vite/services/ssr/assets/pieces-B2e-Zde1.js
var EMPTY_IDENTITY = {
	name: "",
	email: "",
	line: ""
};
var MAX_SRC_CHARS = 16e5;
/** Address safe to store and render. Empty is allowed for notes. */
function isSafeSrc(src) {
	if (src === "") return true;
	if (src.length > 16e5) return false;
	if (src.startsWith("data:image/jpeg") || src.startsWith("data:image/png") || src.startsWith("data:image/webp")) return true;
	if (src.startsWith("data:video/mp4") || src.startsWith("data:video/webm")) return true;
	if (!src.startsWith("https://") || src.length > 2e3 || /\s/.test(src)) return false;
	try {
		return new URL(src).protocol === "https:";
	} catch {
		return false;
	}
}
function isShareable(piece) {
	if (piece.localOnly) return false;
	if (piece.kind === "note") return true;
	return isSafeSrc(piece.src) && piece.src !== "";
}
var YT_ID = /^[\w-]{6,20}$/;
/** Turn a hosted film link into an embed, or null if it should be a video element / plain link. */
function toEmbed(src) {
	let url;
	try {
		url = new URL(src);
	} catch {
		return null;
	}
	if (url.protocol !== "https:") return null;
	const host = url.hostname.replace(/^www\./, "");
	if (host === "youtu.be") {
		const id = url.pathname.split("/").filter(Boolean)[0] ?? "";
		return YT_ID.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : null;
	}
	if (host === "youtube.com" || host === "m.youtube.com") {
		const fromQuery = url.searchParams.get("v") ?? "";
		const fromPath = url.pathname.split("/").filter(Boolean).pop() ?? "";
		const id = YT_ID.test(fromQuery) ? fromQuery : YT_ID.test(fromPath) ? fromPath : "";
		return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
	}
	if (host === "vimeo.com" || host === "player.vimeo.com") {
		const id = url.pathname.split("/").filter(Boolean).find((part) => /^\d{6,12}$/.test(part));
		return id ? `https://player.vimeo.com/video/${id}` : null;
	}
	return null;
}
export { toEmbed as a, isShareable as i, MAX_SRC_CHARS as n, isSafeSrc as r, EMPTY_IDENTITY as t };
