export type Country = { name: string; region: string; id: string; coords: [number, number] };

// The 20 markets listed on the current site. TODO(client-countries): client to supply the full 40+ list;
// every entry needs region + ISO numeric id (map) + [lon, lat].
export const countries: Country[] = [
  { name: "United States", region: "North America", id: "840", coords: [-98, 39] },
  { name: "Canada", region: "North America", id: "124", coords: [-100, 57] },
  { name: "Brazil", region: "South America", id: "076", coords: [-52, -11] },
  { name: "United Kingdom", region: "Europe", id: "826", coords: [-2, 54] },
  { name: "Germany", region: "Europe", id: "276", coords: [10, 51] },
  { name: "France", region: "Europe", id: "250", coords: [2, 46.5] },
  { name: "Italy", region: "Europe", id: "380", coords: [12.5, 42.5] },
  { name: "Netherlands", region: "Europe", id: "528", coords: [5.3, 52.2] },
  { name: "Spain", region: "Europe", id: "724", coords: [-3.7, 40.2] },
  { name: "Norway", region: "Europe", id: "578", coords: [9, 61] },
  { name: "Turkey", region: "Middle East", id: "792", coords: [35, 39] },
  { name: "UAE", region: "Middle East", id: "784", coords: [54, 24] },
  { name: "Saudi Arabia", region: "Middle East", id: "682", coords: [45, 24] },
  { name: "China", region: "Asia Pacific", id: "156", coords: [104, 35] },
  { name: "Japan", region: "Asia Pacific", id: "392", coords: [138, 36] },
  { name: "South Korea", region: "Asia Pacific", id: "410", coords: [128, 36] },
  { name: "Singapore", region: "Asia Pacific", id: "702", coords: [103.8, 1.35] },
  { name: "Malaysia", region: "Asia Pacific", id: "458", coords: [102, 4] },
  { name: "Australia", region: "Asia Pacific", id: "036", coords: [134, -25] },
  { name: "South Africa", region: "Africa", id: "710", coords: [24, -29] },
];

export const regions = [...new Set(countries.map((c) => c.region))];
export const pakistan = { name: "Pakistan", id: "586", coords: [74.35, 31.55] as [number, number] };
