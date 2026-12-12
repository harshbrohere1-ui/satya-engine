// satya.lessons cast: one family (inkbeat family.ts), Indian chawl characters. No real likeness.
import type { CharacterSpec } from "../inkbeat/char/Character3D";
import { ELDER_BUILD, HAIR, SKIN } from "../inkbeat/char/family";

export const RAVI = {
  height: 1.72,
  build: { torso: "block", torsoWidth: 1.0 },
  look: {
    skin: SKIN.tan,
    outfit: "jacket",
    colors: { top: "#c8452e", inner: "#efe6d2", bottom: "#2f3a5a", shoes: "#3a2a22", accent: "#e8d6a8" },
    hair: "swoop",
    hairColor: HAIR.black,
    face: { nose: "button", blush: 0.18, brow: 1.2, eyeColor: "#2a1d1a" },
    seed: 11,
  },
} satisfies CharacterSpec;

export const MAA = {
  height: 1.56,
  build: ELDER_BUILD,
  look: {
    skin: SKIN.medium,
    outfit: "apron",
    colors: { top: "#2e8a5a", inner: "#d6a137", bottom: "#2e8a5a", shoes: "#5a3a2b", accent: "#d6a137" },
    hair: "bun",
    hairColor: "#4a4448",
    face: { nose: "button", blush: 0.25, lines: true, brow: 1.1, eyeColor: "#2a1d1a" },
    seed: 21,
  },
} satisfies CharacterSpec;

export const YADAV = {
  height: 1.78,
  build: { torso: "block", torsoWidth: 1.12, torsoDepth: 1.1 },
  look: {
    skin: SKIN.brown,
    outfit: "shirt",
    colors: { top: "#b89a62", inner: "#b89a62", bottom: "#8a7048", shoes: "#2a1e18", accent: "#3a2a1a" },
    hair: "crop",
    hairColor: HAIR.black,
    hat: "cap",
    hatColor: "#8a7048",
    hatBand: "#2a2a3a",
    mustache: true,
    face: { nose: "hook", blush: 0.12, brow: 1.4, eyeColor: "#2a1d1a" },
    seed: 31,
  },
} satisfies CharacterSpec;

export const PINKY = {
  height: 1.6,
  build: { torso: "pear", torsoWidth: 0.98 },
  look: {
    skin: SKIN.light,
    outfit: "sweater",
    colors: { top: "#d0457a", inner: "#efe6d2", bottom: "#4a2a5a", shoes: "#5a3a2b", accent: "#e8d6a8" },
    hair: "bob",
    hairColor: HAIR.black,
    face: { nose: "button", blush: 0.4, lash: true, eyeColor: "#2a1d1a" },
    seed: 41,
  },
} satisfies CharacterSpec;

export const SHARMA = {
  height: 1.68,
  build: { torso: "barrel", torsoWidth: 1.15, torsoDepth: 1.15 },
  look: {
    skin: SKIN.medium,
    outfit: "vest",
    colors: { top: "#3d5fbf", inner: "#efe6d2", bottom: "#efe6d2", shoes: "#3a2a22", accent: "#c99f4b" },
    hair: "sides",
    hairColor: HAIR.silver,
    glasses: true,
    mustache: true,
    face: { nose: "hook", blush: 0.2, lines: true, eyeColor: "#2a1d1a" },
    seed: 51,
  },
} satisfies CharacterSpec;

export const CLERK = {
  height: 1.64,
  build: { torso: "pear", torsoWidth: 1.0 },
  look: {
    skin: SKIN.light,
    outfit: "shirt",
    colors: { top: "#e8f0f4", inner: "#e8f0f4", bottom: "#3b3d46", shoes: "#2a2a2a", accent: "#7ab0c8" },
    hair: "bun",
    hairColor: HAIR.black,
    glasses: "#3a3a4a",
    face: { nose: "button", blush: 0.3, lash: true },
    seed: 61,
  },
} satisfies CharacterSpec;

export const BUNTY = {
  height: 1.66,
  build: { torso: "block", torsoWidth: 0.98 },
  look: {
    skin: SKIN.medium,
    outfit: "shirt",
    colors: { top: "#e8b030", inner: "#e8b030", bottom: "#3c5280", shoes: "#e8e4dc", accent: "#3a2a22" },
    hair: "curly",
    hairColor: HAIR.black,
    face: { nose: "button", blush: 0.3, brow: 1.1, eyeColor: "#2a1d1a" },
    seed: 101,
  },
} satisfies CharacterSpec;

export const MUNNI = {
  height: 1.16,
  build: { headScale: 1.32, torso: "barrel", torsoWidth: 1.0, armLength: 0.82, limb: 0.95 },
  look: {
    skin: SKIN.medium,
    outfit: "apron",
    colors: { top: "#e86a9a", inner: "#ffd0e0", bottom: "#e86a9a", shoes: "#c8302a", accent: "#ffffff" },
    hair: "bob",
    hairColor: HAIR.black,
    face: { nose: "button", blush: 0.5, lash: true, eyeColor: "#2a1d1a" },
    seed: 111,
  },
} satisfies CharacterSpec;

export const REKHA = {
  height: 1.58,
  build: { torso: "pear", torsoWidth: 1.05, stoop: 4 },
  look: {
    skin: SKIN.light,
    outfit: "apron",
    colors: { top: "#8a3a8a", inner: "#e8a030", bottom: "#8a3a8a", shoes: "#5a3a2b", accent: "#e8a030" },
    hair: "bun",
    hairColor: "#3a3036",
    glasses: "#8a6a3a",
    face: { nose: "button", blush: 0.35, lines: true, eyeColor: "#2a1d1a" },
    seed: 121,
  },
} satisfies CharacterSpec;

export const PANDEY = {
  height: 1.66,
  build: { torso: "barrel", torsoWidth: 1.12, torsoDepth: 1.1 },
  look: {
    skin: SKIN.tan,
    outfit: "vest",
    colors: { top: "#7a5a3a", inner: "#f4f0e6", bottom: "#f4f0e6", shoes: "#3a2a22", accent: "#c99f4b" },
    hair: "sides",
    hairColor: HAIR.black,
    hat: "flat",
    hatColor: "#f4f0e6",
    mustache: true,
    face: { nose: "hook", blush: 0.2, brow: 1.3, eyeColor: "#2a1d1a" },
    seed: 141,
  },
} satisfies CharacterSpec;

export const MUMMY = {
  height: 1.6,
  build: { torso: "pear", torsoWidth: 1.0 },
  look: {
    skin: SKIN.medium,
    outfit: "apron",
    colors: { top: "#c8452e", inner: "#d6a137", bottom: "#c8452e", shoes: "#5a3a2b", accent: "#d6a137" },
    hair: "bun",
    hairColor: HAIR.black,
    face: { nose: "button", blush: 0.3, lash: true, eyeColor: "#2a1d1a" },
    seed: 151,
  },
} satisfies CharacterSpec;

export const SURESH = {
  height: 1.68,
  build: { torso: "pear", torsoWidth: 1.05, stoop: 7 },
  look: {
    skin: SKIN.medium,
    outfit: "sweater",
    colors: { top: "#7c9868", inner: "#efe6d2", bottom: "#6b4b3b", shoes: "#3a2a22", accent: "#e8d6a8" },
    hair: "sides",
    hairColor: HAIR.snow,
    glasses: true,
    face: { nose: "hook", blush: 0.18, lines: true, brow: 1.2, eyeColor: "#2a1d1a" },
    seed: 161,
  },
} satisfies CharacterSpec;

export const SCAMMER = {
  height: 1.74,
  build: { torso: "block", torsoWidth: 1.0 },
  look: {
    skin: SKIN.medium,
    outfit: "sweater",
    colors: { top: "#2b2d35", inner: "#3b3d46", bottom: "#26232b", shoes: "#1a1a1a", accent: "#3b3d46" },
    hair: "crop",
    hairColor: HAIR.black,
    face: { nose: "hook", brow: 1.4 },
    seed: 81,
  },
} satisfies CharacterSpec;

export const DADAJI = {
  height: 1.62,
  build: ELDER_BUILD,
  look: {
    skin: SKIN.tan,
    outfit: "sweater",
    colors: { top: "#8a6a4a", inner: "#f4f0e6", bottom: "#f4f0e6", shoes: "#3a2a22", accent: "#d6a137" },
    hair: "sides",
    hairColor: HAIR.snow,
    mustache: true,
    face: { nose: "button", blush: 0.18, lines: true, brow: 1.2, eyeColor: "#2a1d1a" },
    seed: 171,
  },
} satisfies CharacterSpec;
