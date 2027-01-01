import { createFileRoute } from "@tanstack/react-router";
import { useState, type DragEvent, type FormEvent } from "react";
import { useBench } from "@/components/bench-context";
import { PageHero } from "@/components/editorial";
import { SiteFrame } from "@/components/site-frame";
import { SLOTS } from "@/content/site";
import { compressImage, readFileAsDataUrl } from "@/lib/bench-store";
import { isSafeSrc, toEmbed, type Kind, type LocalPiece, type Slot } from "@/lib/pieces";

export const Route = createFileRoute("/log")({
  head: () => ({
    meta: [
      { title: "Log — file stills, films, and notes · Lumen" },
      {
        name: "description",
        content: "Add images, videos, and notes to the laser-diagnostics benches, one record at a time.",
      },
    ],
  }),
  component: LogPage,
});

const KIND_LABEL: Record<Kind, string> = {
  image: "Still",
  video: "Film",
  note: "Note",
};

function LogPage() {
  const { pieces, ready, identity, setIdentity, urls, add, remove } = useBench();
  const [slot, setSlot] = useState<Slot>("crds");
  const [kind, setKind] = useState<Kind>("image");
  const [title, setTitle] = useState("");
  const [caption, setCaption] = useState("");
  const [body, setBody] = useState("");
  const [url, setUrl] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [hot, setHot] = useState(false);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [armed, setArmed] = useState<string | null>(null);

  function takeFile(next: File) {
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

  function onDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setHot(false);
    const next = event.dataTransfer.files?.[0];
    if (next) takeFile(next);
  }

  async function onSubmit(event: FormEvent) {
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
      let result: { shared: boolean; warning?: string };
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
          mime: "text/plain",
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
          mime: "image/jpeg",
        });
      } else if (file) {
        let src = "";
        if (file.size < 900_000) {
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
          blob: src ? undefined : file,
          localOnly: src === "",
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
          mime: toEmbed(href) ? "text/html" : "video/mp4",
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
      else if (kind === "video" && file && !result.shared) {
        setMessage("Playing on this browser. Paste an https link if everyone should see the film.");
      } else {
        setMessage(`Filed on ${SLOTS.find((item) => item.id === slot)?.label ?? "the bench"}. It is on that page now.`);
      }
    } catch (error) {
      setProblem(error instanceof Error ? error.message : "Could not file that record.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <SiteFrame>
      <PageHero kicker="The bench log" title={<>File it <em>when</em> you have it.</>}>
        <span className="quiet">Stills are resized and kept with the site, on the page you choose. </span>
        Notes too. Films: paste a link so visitors can press play. A large video file plays here, on this browser, until it is hosted.
      </PageHero>

      <section className="section-block veil">
        <div className="detail-grid">
          <form className="grid gap-5" onSubmit={onSubmit}>
            <div>
              <p className="meta mb-2">On this browser only</p>
              <div className="grid gap-3">
                <label>
                  <span className="meta">How the papers are signed</span>
                  <input
                    className="ink-input mt-2"
                    value={identity.name}
                    maxLength={120}
                    autoComplete="name"
                    placeholder="Your name, when you want it on the citations"
                    onChange={(event) => setIdentity({ ...identity, name: event.target.value })}
                  />
                </label>
                <label>
                  <span className="meta">Correspondence</span>
                  <input
                    className="ink-input mt-2"
                    type="email"
                    inputMode="email"
                    value={identity.email}
                    maxLength={160}
                    autoComplete="email"
                    placeholder="name@lab.edu"
                    onChange={(event) => setIdentity({ ...identity, email: event.target.value })}
                  />
                </label>
                <label>
                  <span className="meta">One line on the home page</span>
                  <input
                    className="ink-input mt-2"
                    value={identity.line}
                    maxLength={240}
                    placeholder="Optional — shown above the contact button"
                    onChange={(event) => setIdentity({ ...identity, line: event.target.value })}
                  />
                </label>
              </div>
              <p className="meta mt-3">
                Name, email, and that line stay in this browser. They are not published. Ask in the chat when they should be signed on the public site.
              </p>
            </div>

            <div>
              <p className="meta mb-2">Where it belongs</p>
              <div className="seg" role="group" aria-label="Page">
                {SLOTS.map((item) => (
                  <button key={item.id} type="button" data-on={slot === item.id} onClick={() => setSlot(item.id)}>
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="meta mb-2">What it is</p>
              <div className="seg" role="group" aria-label="Kind of record">
                {(Object.keys(KIND_LABEL) as Kind[]).map((item) => (
                  <button key={item} type="button" data-on={kind === item} onClick={() => setKind(item)}>
                    {KIND_LABEL[item]}
                  </button>
                ))}
              </div>
            </div>

            <label>
              <span className="meta">Title</span>
              <input
                className="ink-input mt-2"
                value={title}
                maxLength={180}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Methane jet, x/D = 10"
              />
            </label>

            <label>
              <span className="meta">Caption</span>
              <input
                className="ink-input mt-2"
                value={caption}
                maxLength={600}
                onChange={(event) => setCaption(event.target.value)}
                placeholder="What a visitor should notice"
              />
            </label>

            {kind === "note" ? (
              <label>
                <span className="meta">The note</span>
                <textarea
                  className="ink-input mt-2"
                  value={body}
                  maxLength={8000}
                  onChange={(event) => setBody(event.target.value)}
                  placeholder="A paragraph the page should carry."
                />
              </label>
            ) : null}

            {kind === "video" ? (
              <label>
                <span className="meta">Https link</span>
                <input
                  className="ink-input mt-2"
                  value={url}
                  inputMode="url"
                  placeholder="https://…"
                  onChange={(event) => setUrl(event.target.value)}
                />
              </label>
            ) : null}

            {kind !== "note" ? (
              <div
                className="drop"
                data-hot={hot}
                onDragOver={(event) => {
                  event.preventDefault();
                  setHot(true);
                }}
                onDragLeave={() => setHot(false)}
                onDrop={onDrop}
              >
                {preview ? <img src={preview} alt="" className="mb-3 max-h-40 object-contain" /> : null}
                <p className="font-serif text-xl">{file ? file.name : kind === "image" ? "Drop a still" : "Or drop a video file"}</p>
                <label className="pill ghost mt-2">
                  Choose a file
                  <input
                    className="sr-only"
                    type="file"
                    accept={kind === "video" ? "video/mp4,video/webm,video/*" : "image/*"}
                    onChange={(event) => {
                      const next = event.target.files?.[0];
                      if (next) takeFile(next);
                      event.target.value = "";
                    }}
                  />
                </label>
              </div>
            ) : null}

            {problem ? <p className="warn">{problem}</p> : null}
            {message ? <p className="ok">{message}</p> : null}

            <button className="pill w-fit" type="submit" disabled={busy}>
              {busy ? "Filing…" : "File on the bench"}
            </button>
          </form>

          <div>
            <p className="meta mb-4">{ready ? `${pieces.length} filed` : "Opening the log…"}</p>
            <div>
              {pieces.length === 0 && ready ? (
                <p className="lede">The log is empty. The first still you file will show on the page you picked.</p>
              ) : null}
              {[...pieces].reverse().map((piece) => (
                <LogRow
                  key={piece.id}
                  piece={piece}
                  src={urls[piece.id] || piece.src}
                  armed={armed === piece.id}
                  onArm={() => setArmed(piece.id)}
                  onCancel={() => setArmed(null)}
                  onRemove={async () => {
                    setProblem(null);
                    try {
                      await remove(piece.id);
                      setArmed(null);
                    } catch (error) {
                      setProblem(error instanceof Error ? error.message : "Could not remove that record.");
                    }
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}

function LogRow({
  piece,
  src,
  armed,
  onArm,
  onCancel,
  onRemove,
}: {
  piece: LocalPiece;
  src: string;
  armed: boolean;
  onArm: () => void;
  onCancel: () => void;
  onRemove: () => void;
}) {
  const where = SLOTS.find((item) => item.id === piece.slot)?.label ?? piece.slot;
  return (
    <article className="log-row">
      <div className="flex h-16 w-20 items-center justify-center bg-ink text-paper">
        {piece.kind === "image" && src ? <img src={src} alt="" className="h-16 w-20 object-cover" /> : null}
        {piece.kind !== "image" ? <span className="meta text-paper/70">{KIND_LABEL[piece.kind]}</span> : null}
      </div>
      <div className="min-w-0">
        <p className="font-serif text-xl leading-tight">{piece.title}</p>
        <p className="meta mt-1">
          {where}
          {piece.localOnly ? " · this browser" : ""}
          {piece.caption ? ` · ${piece.caption}` : ""}
        </p>
      </div>
      <div className="flex gap-2">
        {armed ? (
          <>
            <button type="button" className="pill" onClick={onRemove}>
              Confirm
            </button>
            <button type="button" className="pill ghost" onClick={onCancel}>
              Keep
            </button>
          </>
        ) : (
          <button type="button" className="pill ghost" onClick={onArm}>
            Remove
          </button>
        )}
      </div>
    </article>
  );
}
