export const KINDS = ["image", "video", "note"] as const;
export const SLOT_IDS = ["home", "crds", "lif", "flows"] as const;

export type Kind = (typeof KINDS)[number];
export type Slot = (typeof SLOT_IDS)[number];

export type Piece = {
  id: string;
  kind: Kind;
  slot: Slot;
  title: string;
  caption: string;
  body: string;
  src: string;
  mime: string;
  createdAt: string;
};

/** A piece that may also hold a film too large to store with the public site. */
export type LocalPiece = Piece & {
  blob?: Blob;
  localOnly?: boolean;
};

export type Identity = {
  name: string;
  email: string;
  line: string;
};

export const EMPTY_IDENTITY: Identity = { name: "", email: "", line: "" };

export const MAX_RECORDS = 40;
export const MAX_SRC_CHARS = 1_600_000;

export function isKind(value: string): value is Kind {
  return (KINDS as readonly string[]).includes(value);
}

export function isSlot(value: string): value is Slot {
  return (SLOT_IDS as readonly string[]).includes(value);
}

/** Address safe to store and render. Empty is allowed for notes. */
export function isSafeSrc(src: string): boolean {
  if (src === "") return true;
  if (src.length > MAX_SRC_CHARS) return false;
  if (src.startsWith("data:image/jpeg") || src.startsWith("data:image/png") || src.startsWith("data:image/webp")) {
    return true;
  }
  if (src.startsWith("data:video/mp4") || src.startsWith("data:video/webm")) return true;
  if (!src.startsWith("https://") || src.length > 2000 || /\s/.test(src)) return false;
  try {
    const url = new URL(src);
    return url.protocol === "https:";
  } catch {
    return false;
  }
}

export function isShareable(piece: { kind: Kind; src: string; localOnly?: boolean }): boolean {
  if (piece.localOnly) return false;
  if (piece.kind === "note") return true;
  return isSafeSrc(piece.src) && piece.src !== "";
}

const YT_ID = /^[\w-]{6,20}$/;

/** Turn a hosted film link into an embed, or null if it should be a video element / plain link. */
export function toEmbed(src: string): string | null {
  let url: URL;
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
