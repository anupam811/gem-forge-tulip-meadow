import { Link } from "@tanstack/react-router";
import { SectionHead } from "@/components/editorial";
import { useBench } from "@/components/bench-context";
import { toEmbed, type LocalPiece, type Slot } from "@/lib/pieces";

const TITLES: Record<Slot, string> = {
  home: "Home",
  crds: "CRDS",
  lif: "LIF",
  flows: "Flows",
};

function viewSrc(piece: LocalPiece, urls: Record<string, string>) {
  return urls[piece.id] || piece.src;
}

function Film({ src, title }: { src: string; title: string }) {
  const embed = toEmbed(src);
  if (embed) {
    return <iframe src={embed} title={title} allow="fullscreen; picture-in-picture" allowFullScreen />;
  }
  const playable =
    src.startsWith("blob:") || src.startsWith("data:video/") || /\.(mp4|webm|ogg)(\?|#|$)/i.test(src);
  if (playable) {
    return <video src={src} controls playsInline preload="metadata" />;
  }
  if (src.startsWith("https://")) {
    return (
      <a className="enter" href={src} target="_blank" rel="noreferrer">
        Open the film
      </a>
    );
  }
  return null;
}

function PieceView({ piece, src }: { piece: LocalPiece; src: string }) {
  if (piece.kind === "note") {
    return (
      <blockquote className="note-card">
        <p>{piece.body || piece.caption}</p>
        <footer className="mt-4 font-mono text-xs tracking-widest text-muted">{piece.title}</footer>
      </blockquote>
    );
  }
  return (
    <figure className="shot">
      {piece.kind === "image" && (src.startsWith("data:image/") || src.startsWith("https://") || src.startsWith("blob:")) ? (
        <img src={src} alt={piece.title} />
      ) : null}
      {piece.kind === "video" ? <Film src={src} title={piece.title} /> : null}
      <figcaption>
        {piece.title}
        {piece.caption ? ` — ${piece.caption}` : ""}
        {piece.localOnly ? " — this browser only" : ""}
      </figcaption>
    </figure>
  );
}

export function BenchGallery({ slot }: { slot: Slot }) {
  const { pieces, ready, urls } = useBench();
  if (!ready) return null;
  const rows = pieces.filter((piece) => piece.slot === slot);

  return (
    <section className="section-block veil" id="from-the-bench">
      <SectionHead num="§ — From the bench" title={<>Filed under <em>{TITLES[slot]}</em>.</>} />
      {rows.length === 0 ? (
        <p className="lede">
          <span className="quiet">Nothing filed here yet. </span>
          Stills, films, and notes you add in the log land on this page.
        </p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {rows.map((piece) => (
            <PieceView key={piece.id} piece={piece} src={viewSrc(piece, urls)} />
          ))}
        </div>
      )}
      <Link to="/log" className="enter mt-8">
        {rows.length === 0 ? "Open the log" : "Add another"}
      </Link>
    </section>
  );
}
