import { listMedia, removeMedia, saveMedia } from "@/lib/media.functions";
import {
  EMPTY_IDENTITY,
  isShareable,
  MAX_SRC_CHARS,
  type Identity,
  type LocalPiece,
  type Piece,
} from "@/lib/pieces";

const DB_NAME = "lumen-bench";
const STORE = "pieces";
const IDENTITY_KEY = "lumen-identity-v1";

function openDb(): Promise<IDBDatabase> {
  if (typeof indexedDB === "undefined") {
    return Promise.reject(new Error("This browser cannot keep a local copy of the log."));
  }
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: "id" });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error("Could not open the bench log."));
  });
}

function idbAll(): Promise<LocalPiece[]> {
  return openDb().then(
    (db) =>
      new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, "readonly");
        const req = tx.objectStore(STORE).getAll();
        req.onsuccess = () => resolve((req.result as LocalPiece[]) ?? []);
        req.onerror = () => reject(req.error ?? new Error("Could not read the bench log."));
      }),
  );
}

function idbPut(piece: LocalPiece): Promise<void> {
  return openDb().then(
    (db) =>
      new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, "readwrite");
        tx.objectStore(STORE).put(piece);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error ?? new Error("Could not save locally."));
      }),
  );
}

function idbDel(id: string): Promise<void> {
  return openDb().then(
    (db) =>
      new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, "readwrite");
        tx.objectStore(STORE).delete(id);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error ?? new Error("Could not remove the local copy."));
      }),
  );
}

function toPayload(piece: Piece) {
  return {
    id: piece.id,
    kind: piece.kind,
    slot: piece.slot,
    title: piece.title,
    caption: piece.caption,
    body: piece.body,
    src: piece.src,
    mime: piece.mime,
    createdAt: piece.createdAt,
  };
}

async function pushIfShareable(piece: LocalPiece): Promise<boolean> {
  if (!isShareable(piece)) return false;
  await saveMedia({ data: toPayload(piece) });
  return true;
}

export async function loadPieces(): Promise<LocalPiece[]> {
  const local = await idbAll().catch(() => [] as LocalPiece[]);
  let remote: Piece[] = [];
  try {
    remote = await listMedia();
  } catch {
    remote = [];
  }
  const map = new Map<string, LocalPiece>();
  for (const row of remote) map.set(row.id, row);
  for (const row of local) {
    const prev = map.get(row.id);
    map.set(row.id, {
      ...prev,
      ...row,
      src: row.src || prev?.src || "",
      blob: row.blob,
      localOnly: row.localOnly,
    });
  }
  const merged = [...map.values()].sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  const remoteIds = new Set(remote.map((row) => row.id));
  for (const row of local) {
    if (remoteIds.has(row.id) || !isShareable(row)) continue;
    try {
      await pushIfShareable(row);
    } catch {
      // The public copy can catch up on the next visit.
    }
  }
  return merged;
}

export async function filePiece(
  input: Omit<LocalPiece, "id" | "createdAt">,
): Promise<{ piece: LocalPiece; shared: boolean; warning?: string }> {
  const piece: LocalPiece = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    caption: input.caption ?? "",
    body: input.body ?? "",
    src: input.src ?? "",
    mime: input.mime ?? "",
  };
  await idbPut(piece);
  if (!isShareable(piece)) return { piece, shared: false };
  try {
    await pushIfShareable(piece);
    return { piece, shared: true };
  } catch (error) {
    const warning = error instanceof Error ? error.message : "Saved on this browser only.";
    return { piece, shared: false, warning };
  }
}

export async function deletePiece(piece: LocalPiece): Promise<void> {
  if (isShareable(piece) || piece.src.startsWith("data:") || piece.src.startsWith("https:")) {
    await removeMedia({ data: { id: piece.id } });
  }
  await idbDel(piece.id);
}

export function readIdentity(): Identity {
  if (typeof localStorage === "undefined") return EMPTY_IDENTITY;
  try {
    const raw = localStorage.getItem(IDENTITY_KEY);
    if (!raw) return EMPTY_IDENTITY;
    const parsed = JSON.parse(raw) as Partial<Identity>;
    return {
      name: typeof parsed.name === "string" ? parsed.name.slice(0, 120) : "",
      email: typeof parsed.email === "string" ? parsed.email.slice(0, 160) : "",
      line: typeof parsed.line === "string" ? parsed.line.slice(0, 240) : "",
    };
  } catch {
    return EMPTY_IDENTITY;
  }
}

export function writeIdentity(identity: Identity) {
  localStorage.setItem(
    IDENTITY_KEY,
    JSON.stringify({
      name: identity.name.slice(0, 120),
      email: identity.email.slice(0, 160),
      line: identity.line.slice(0, 240),
    }),
  );
}

export async function compressImage(file: File): Promise<string> {
  const bitmap = await loadBitmap(file);
  const maxEdge = 1600;
  const scale = Math.min(1, maxEdge / Math.max(bitmap.width, bitmap.height));
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not prepare that still.");
  ctx.drawImage(bitmap, 0, 0, width, height);
  if ("close" in bitmap) bitmap.close();
  let quality = 0.82;
  let url = canvas.toDataURL("image/jpeg", quality);
  while (url.length > 1_450_000 && quality > 0.42) {
    quality -= 0.1;
    url = canvas.toDataURL("image/jpeg", quality);
  }
  if (url.length > MAX_SRC_CHARS) {
    throw new Error("That still is still too heavy after resizing. Try a smaller image.");
  }
  return url;
}

async function loadBitmap(file: File): Promise<ImageBitmap> {
  try {
    return await createImageBitmap(file);
  } catch {
    const url = URL.createObjectURL(file);
    try {
      const image = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error("Could not read that image."));
        el.src = url;
      });
      return await createImageBitmap(image);
    } finally {
      URL.revokeObjectURL(url);
    }
  }
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ""));
    reader.onerror = () => reject(new Error("Could not read that file."));
    reader.readAsDataURL(file);
  });
}
