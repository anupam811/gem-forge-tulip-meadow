export const APP_NAME = "Lumen";

export const SLOTS = [
  { id: "home", label: "Home" },
  { id: "crds", label: "CRDS" },
  { id: "lif", label: "LIF" },
  { id: "flows", label: "Flows" },
] as const;

export type SlotId = (typeof SLOTS)[number]["id"];

export const BENCH_PAPERS = [
  {
    n: "01",
    title: "Quantitative methane imaging in a turbulent jet by cavity ring-down absorption.",
    venue: "Exp. Fluids",
    year: "2025",
  },
  {
    n: "02",
    title: "Planar fluorescence of NO as a passive scalar in subsonic mixing layers.",
    venue: "Exp. Fluids",
    year: "2024",
  },
  {
    n: "03",
    title: "Optical diagnostics of non-reactive flows: from point absorption to planar fluorescence.",
    venue: "PhD",
    year: "2026",
  },
] as const;

export const CRDS_REFS = [
  {
    n: "[1]",
    authors: "O'Keefe & Deacon",
    title: "Cavity ring-down optical spectrometer for absorption measurements using pulsed laser sources.",
    year: "Rev. Sci. Instrum. · 1988",
  },
  {
    n: "[2]",
    authors: "Berden, Peeters & Meijer",
    title: "Cavity ring-down spectroscopy: experimental schemes and applications.",
    year: "Int. Rev. Phys. Chem. · 2000",
  },
  {
    n: "[3]",
    authors: "Romanin, et al.",
    title: "Quantitative imaging of a scalar field by CRDS.",
    year: "Exp. Fluids · 2021",
  },
  {
    n: "[4]",
    authors: "This laboratory",
    title: "Methane in a turbulent jet by cavity ring-down.",
    year: "Exp. Fluids · 2025",
  },
] as const;

export const LIF_REFS = [
  {
    n: "[1]",
    authors: "Eckbreth",
    title: "Laser Diagnostics for Combustion Temperature and Species.",
    year: "Book · 1996",
  },
  {
    n: "[2]",
    authors: "Thurber & Hanson",
    title: "Acetone fluorescence: pressure and temperature dependence.",
    year: "Appl. Phys. B · 1999",
  },
  {
    n: "[3]",
    authors: "Verhiejen, et al.",
    title: "NO-PLIF as a passive scalar in turbulent flows.",
    year: "Exp. Fluids · 2018",
  },
  {
    n: "[4]",
    authors: "This laboratory",
    title: "Planar fluorescence of NO in subsonic mixing layers.",
    year: "Exp. Fluids · 2024",
  },
] as const;
