import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { deletePiece, filePiece, loadPieces, readIdentity, writeIdentity } from "@/lib/bench-store";
import { EMPTY_IDENTITY, type Identity, type LocalPiece } from "@/lib/pieces";

type AddResult = { shared: boolean; warning?: string };

type BenchValue = {
  pieces: LocalPiece[];
  ready: boolean;
  identity: Identity;
  urls: Record<string, string>;
  setIdentity: (next: Identity) => void;
  add: (input: Omit<LocalPiece, "id" | "createdAt">) => Promise<AddResult>;
  remove: (id: string) => Promise<void>;
};

const BenchContext = createContext<BenchValue | null>(null);

export function BenchProvider({ children }: { children: ReactNode }) {
  const [pieces, setPieces] = useState<LocalPiece[]>([]);
  const [ready, setReady] = useState(false);
  const [identity, setIdentityState] = useState<Identity>(EMPTY_IDENTITY);
  const [urls, setUrls] = useState<Record<string, string>>({});

  useEffect(() => {
    let cancel = false;
    setIdentityState(readIdentity());
    loadPieces()
      .then((rows) => {
        if (!cancel) setPieces(rows);
      })
      .finally(() => {
        if (!cancel) setReady(true);
      });
    return () => {
      cancel = true;
    };
  }, []);

  useEffect(() => {
    const created: string[] = [];
    const next: Record<string, string> = {};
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

  const value = useMemo<BenchValue>(
    () => ({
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
        return { shared: result.shared, warning: result.warning };
      },
      remove: async (id) => {
        const piece = pieces.find((row) => row.id === id);
        if (!piece) return;
        await deletePiece(piece);
        setPieces((prev) => prev.filter((row) => row.id !== id));
      },
    }),
    [pieces, ready, identity, urls],
  );

  return <BenchContext.Provider value={value}>{children}</BenchContext.Provider>;
}

export function useBench() {
  const ctx = useContext(BenchContext);
  if (!ctx) throw new Error("The bench log is unavailable.");
  return ctx;
}

export function useBenchMaybe() {
  return useContext(BenchContext);
}

export function useByline() {
  const { identity } = useBench();
  return identity.name.trim() || "This laboratory";
}
