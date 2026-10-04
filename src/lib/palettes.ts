export type Palette = {
  id: string;
  name: string;
  skyTop: string;
  skyMid: string;
  skyHorizon: string;
  ground: string;
  groundDeep: string;
  mist: string;
  trunk: string;
  twig: string;
  leaf: string;
  leafAlt: string;
  blossom: string;
  blossomCore: string;
  glow: string;
};

export const PALETTES: Palette[] = [
  {
    id: "daemmerung",
    name: "Dämmerung",
    skyTop: "#141820",
    skyMid: "#3a3648",
    skyHorizon: "#c4896c",
    ground: "#1a1612",
    groundDeep: "#100e0c",
    mist: "rgba(232, 196, 170, 0.16)",
    trunk: "#2c1a12",
    twig: "#a56b45",
    leaf: "#8ea56a",
    leafAlt: "#d2c56a",
    blossom: "#f0b4c0",
    blossomCore: "#fff1df",
    glow: "#f0b08a",
  },
  {
    id: "mooslicht",
    name: "Mooslicht",
    skyTop: "#0e1712",
    skyMid: "#1c3328",
    skyHorizon: "#7f9a62",
    ground: "#101610",
    groundDeep: "#0b100c",
    mist: "rgba(198, 214, 160, 0.16)",
    trunk: "#1c2414",
    twig: "#6d7d45",
    leaf: "#b6c77a",
    leafAlt: "#e4e2a0",
    blossom: "#f3d7c4",
    blossomCore: "#fff8ee",
    glow: "#c5d68a",
  },
  {
    id: "tusche",
    name: "Tusche",
    skyTop: "#121418",
    skyMid: "#2a3038",
    skyHorizon: "#d9d3c7",
    ground: "#1a1c1f",
    groundDeep: "#101114",
    mist: "rgba(236, 230, 220, 0.18)",
    trunk: "#1a1a1a",
    twig: "#5c564e",
    leaf: "#8d9290",
    leafAlt: "#c4b8a4",
    blossom: "#e25b45",
    blossomCore: "#f6efe6",
    glow: "#efe6d6",
  },
  {
    id: "kirsche",
    name: "Kirsche",
    skyTop: "#1a1220",
    skyMid: "#4a2c3d",
    skyHorizon: "#e7a0b4",
    ground: "#1a1214",
    groundDeep: "#120c0e",
    mist: "rgba(242, 190, 204, 0.16)",
    trunk: "#2a161c",
    twig: "#8a4d55",
    leaf: "#6e8f62",
    leafAlt: "#d7c0cf",
    blossom: "#ffd0dc",
    blossomCore: "#fff6f2",
    glow: "#f2b4c6",
  },
  {
    id: "bernstein",
    name: "Bernstein",
    skyTop: "#1a120c",
    skyMid: "#4a3018",
    skyHorizon: "#e0a15a",
    ground: "#140e0a",
    groundDeep: "#0c0907",
    mist: "rgba(240, 196, 130, 0.16)",
    trunk: "#3a2010",
    twig: "#b56a3a",
    leaf: "#c4a15a",
    leafAlt: "#f0d48a",
    blossom: "#f6e1b8",
    blossomCore: "#fff8ea",
    glow: "#f0c27a",
  },
];

export function getPalette(id: string): Palette {
  return PALETTES.find((palette) => palette.id === id) ?? PALETTES[0];
}
