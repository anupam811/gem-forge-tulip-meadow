import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { isSafeSrc, MAX_RECORDS, MAX_SRC_CHARS, type Piece } from "@/lib/pieces";

const Payload = z.object({
  id: z.string().min(8).max(80),
  kind: z.enum(["image", "video", "note"]),
  slot: z.enum(["home", "crds", "lif", "flows"]),
  title: z.string().trim().min(1).max(180),
  caption: z.string().max(600).optional().default(""),
  body: z.string().max(8000).optional().default(""),
  src: z.string().max(MAX_SRC_CHARS).optional().default(""),
  mime: z.string().max(120).optional().default(""),
  createdAt: z.string().min(10).max(40),
});

type Row = {
  id: string;
  kind: string;
  slot: string;
  title: string;
  caption: string;
  body: string;
  src: string;
  mime: string;
  created_at: string;
};

function toPiece(row: Row): Piece | null {
  const parsed = Payload.safeParse({
    id: row.id,
    kind: row.kind,
    slot: row.slot,
    title: row.title,
    caption: row.caption,
    body: row.body,
    src: row.src,
    mime: row.mime,
    createdAt: row.created_at,
  });
  if (!parsed.success) return null;
  if (!isSafeSrc(parsed.data.src)) return null;
  return parsed.data;
}

export const listMedia = createServerFn({ method: "GET" }).handler(async () => {
  const { getSql } = await import("@/lib/db");
  const sql = await getSql();
  const rows = await sql<Row>`
    select id, kind, slot, title, caption, body, src, mime, created_at
    from media
    order by created_at asc
  `;
  return rows.map(toPiece).filter((row): row is Piece => row !== null);
});

export const saveMedia = createServerFn({ method: "POST" })
  .validator((input: unknown) => Payload.parse(input))
  .handler(async ({ data }) => {
    if (!isSafeSrc(data.src)) {
      throw new Error("That address cannot be stored. Use an https link or a still from this page.");
    }
    if (data.kind !== "note" && data.src === "") {
      throw new Error("A still or a film needs a file or an https link.");
    }
    if (data.kind === "note" && data.body.trim() === "" && data.caption.trim() === "") {
      throw new Error("Write a note before filing it.");
    }
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const existing = await sql<{ id: string }>`select id from media where id = ${data.id}`;
    if (existing.length === 0) {
      const counts = await sql<{ n: number | string }>`select count(*)::int as n from media`;
      const n = Number(counts[0]?.n ?? 0);
      if (n >= MAX_RECORDS) {
        throw new Error("The log is holding 40 records. Remove one, then add another.");
      }
    }
    await sql`
      insert into media (id, kind, slot, title, caption, body, src, mime, created_at)
      values (
        ${data.id},
        ${data.kind},
        ${data.slot},
        ${data.title},
        ${data.caption},
        ${data.body},
        ${data.src},
        ${data.mime},
        ${data.createdAt}
      )
      on conflict (id) do update set
        kind = excluded.kind,
        slot = excluded.slot,
        title = excluded.title,
        caption = excluded.caption,
        body = excluded.body,
        src = excluded.src,
        mime = excluded.mime
    `;
    return { ok: true as const };
  });

export const removeMedia = createServerFn({ method: "POST" })
  .validator((input: unknown) => z.object({ id: z.string().min(8).max(80) }).parse(input))
  .handler(async ({ data }) => {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await sql`delete from media where id = ${data.id}`;
    return { ok: true as const };
  });
