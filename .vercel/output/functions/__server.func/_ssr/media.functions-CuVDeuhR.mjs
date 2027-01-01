import { a as string, i as object, t as _enum } from "../_libs/zod.mjs";
import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
import { n as MAX_SRC_CHARS, r as isSafeSrc } from "./pieces-B2e-Zde1.mjs";
// node_modules/.nitro/vite/services/ssr/assets/media.functions-CuVDeuhR.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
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
function toPiece(row) {
	const parsed = Payload.safeParse({
		id: row.id,
		kind: row.kind,
		slot: row.slot,
		title: row.title,
		caption: row.caption,
		body: row.body,
		src: row.src,
		mime: row.mime,
		createdAt: row.created_at
	});
	if (!parsed.success) return null;
	if (!isSafeSrc(parsed.data.src)) return null;
	return parsed.data;
}
var listMedia_createServerFn_handler = createServerRpc({
	id: "3f2c393969bb6742c4169e29e2312769eec13343b7b20b0a255cbcfcc89b1685",
	name: "listMedia",
	filename: "src/lib/media.functions.ts"
}, (opts) => listMedia.__executeServer(opts));
var listMedia = createServerFn({ method: "GET" }).handler(listMedia_createServerFn_handler, async () => {
	const { getSql } = await import("./db-DXsL5DMe.mjs");
	return (await (await getSql())`
    select id, kind, slot, title, caption, body, src, mime, created_at
    from media
    order by created_at asc
  `).map(toPiece).filter((row) => row !== null);
});
var saveMedia_createServerFn_handler = createServerRpc({
	id: "8dbddcdddaa6d2eaffae89b54ed4322a5b8af29df95475ea026f1b84d6210be1",
	name: "saveMedia",
	filename: "src/lib/media.functions.ts"
}, (opts) => saveMedia.__executeServer(opts));
var saveMedia = createServerFn({ method: "POST" }).validator((input) => Payload.parse(input)).handler(saveMedia_createServerFn_handler, async ({ data }) => {
	if (!isSafeSrc(data.src)) throw new Error("That address cannot be stored. Use an https link or a still from this page.");
	if (data.kind !== "note" && data.src === "") throw new Error("A still or a film needs a file or an https link.");
	if (data.kind === "note" && data.body.trim() === "" && data.caption.trim() === "") throw new Error("Write a note before filing it.");
	const { getSql } = await import("./db-DXsL5DMe.mjs");
	const sql = await getSql();
	if ((await sql`select id from media where id = ${data.id}`).length === 0) {
		const counts = await sql`select count(*)::int as n from media`;
		if (Number(counts[0]?.n ?? 0) >= 40) throw new Error("The log is holding 40 records. Remove one, then add another.");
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
	return { ok: true };
});
var removeMedia_createServerFn_handler = createServerRpc({
	id: "3945f671611c6e2a9708aa2bfa127f322e3827719e5771bfeec47c4c65a82285",
	name: "removeMedia",
	filename: "src/lib/media.functions.ts"
}, (opts) => removeMedia.__executeServer(opts));
var removeMedia = createServerFn({ method: "POST" }).validator((input) => object({ id: string().min(8).max(80) }).parse(input)).handler(removeMedia_createServerFn_handler, async ({ data }) => {
	const { getSql } = await import("./db-DXsL5DMe.mjs");
	await (await getSql())`delete from media where id = ${data.id}`;
	return { ok: true };
});
export { listMedia_createServerFn_handler, removeMedia_createServerFn_handler, saveMedia_createServerFn_handler };
