// Swatch colours for the colour dots. Kept in its own file so client components do not pull in the catalogue JSON.
export const colourHex: Record<string, string> = {
  "saddle brown": "#8b4a1f",
  saddle: "#8b4a1f",
  "saddle dark": "#5f3416",
  "antique brown": "#5a3a22",
  "dark brown": "#3b2415",
  "serena brown": "#7a5236",
  "hazelnut brown": "#a0693b",
  "coffee brown": "#4b2e1e",
  brown: "#6b4226",
  mahogany: "#5b2a1c",
  "distressed brown": "#7a5a3a",
  "wood grain": "#8a5a32",
  black: "#141414",
  "black/gold": "#1b1710",
  "woven black": "#1c1c1c",
  "woven black with red lining": "#1c1c1c",
  "saffiano black": "#161616",
  "croco black": "#161616",
  "central black": "#141414",
  tan: "#c9996a",
  blue: "#2c4a7a",
  red: "#9d2a2a",
  orange: "#c8691f",
  cognac: "#9a4e1c",
  hazelnut: "#a0693b",
  bordeaux: "#5c1a2b",
};

/** Filter families so "Saddle Brown", "Antique Brown" and "Coffee Brown" group as Brown. */
export const colourFamily = (name: string): string | null => {
  const n = name.toLowerCase();
  if (n === "standard") return null;
  if (n.includes("black")) return "Black";
  if (n.includes("tan")) return "Tan";
  if (n.includes("blue")) return "Blue";
  if (n.includes("red") && !n.includes("lining")) return "Red";
  if (n.includes("bordeaux")) return "Burgundy";
  if (n.includes("orange")) return "Orange";
  if (/brown|saddle|mahogany|hazelnut|cognac|wood grain|coffee|serena/.test(n)) return "Brown";
  return "Other";
};

/** Real leather swatch textures from the old catalogue (plan §Phase 4). Others fall back to colourHex. */
export const swatchFile: Record<string, string> = {
  "saddle brown": "Saddle_brown.png",
  "antique brown": "Antique_brown.png",
  black: "Black.png",
};
