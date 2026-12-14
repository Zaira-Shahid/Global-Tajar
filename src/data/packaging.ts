// Packaging categories, built only from options already offered on the Private Label page and in the salt data.
// TODO(client-confirm): the client should confirm this list. TODO(client-photo): photos are illustrative stock examples.
export const packaging = [
  {
    slug: "boxes",
    name: "Boxes & Gift Packaging",
    photo: "pack-box",
    items: ["Branded boxes and gift packaging", "Branded dust bags for leather goods", "Gift packaging for salt lamps"],
  },
  {
    slug: "jars",
    name: "Jars, Pouches & Bottles",
    photo: "pack-jars",
    items: ["Private-label glass and PET jars", "Pouches", "Grinder bottles"],
  },
  {
    slug: "bags",
    name: "Printed Bags",
    photo: "pack-bag",
    items: ["Private-label printed bags", "Rice retail packs: 1, 2, 5 and 10 kg", "PP and jute bags, 25 / 50 kg"],
  },
] as const;
