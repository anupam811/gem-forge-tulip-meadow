import type { ReactNode } from "react";

export function SectionHead({ num, title }: { num: string; title: ReactNode }) {
  return (
    <div className="section-head">
      <div className="section-num">{num}</div>
      <h2 className="section-title">{title}</h2>
    </div>
  );
}

export function PageHero({
  kicker,
  title,
  children,
}: {
  kicker: string;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <header className="page-hero">
      <p className="kicker">{kicker}</p>
      <h1 className="display-page">{title}</h1>
      <p className="lede mt-8">{children}</p>
    </header>
  );
}

export function Specs({ cells }: { cells: { dt: string; dd: ReactNode }[] }) {
  return (
    <dl className="specs mt-12">
      {cells.map((cell) => (
        <div className="cell" key={cell.dt}>
          <dt>{cell.dt}</dt>
          <dd>{cell.dd}</dd>
        </div>
      ))}
    </dl>
  );
}

export function References({
  items,
}: {
  items: readonly { n: string; authors: string; title: string; year: string }[];
}) {
  return (
    <div className="refs">
      {items.map((item) => (
        <article className="ref" key={item.n}>
          <div className="num">{item.n}</div>
          <p className="cite">
            {item.authors} — <em>{item.title}</em>
          </p>
          <div className="year">{item.year}</div>
        </article>
      ))}
    </div>
  );
}
