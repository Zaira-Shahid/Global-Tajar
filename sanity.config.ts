"use client"; // required: the embedded Studio renders this config in the browser

import { defineConfig } from "sanity";
import { structureTool, type StructureResolver } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { sanityEnv } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schemas";

const singletons = ["homeSettings", "siteSettings"];

const structure: StructureResolver = (S) =>
  S.list()
    .title("Global Tajar")
    .items([
      S.listItem()
        .title("Inquiries")
        .child(
          S.list()
            .title("Inquiries")
            .items(
              ["New", "Contacted", "Quoted", "Won", "Lost"].map((st) =>
                S.listItem().title(st).child(S.documentList().title(st).filter('_type == "inquiry" && status == $st').params({ st }).defaultOrdering([{ field: "receivedAt", direction: "desc" }])),
              ),
            ),
        ),
      S.divider(),
      ...["leather", "rice", "salt"].map((d) =>
        S.listItem()
          .title(`${d[0].toUpperCase()}${d.slice(1)} products`)
          .child(S.documentList().title(`${d} products`).filter('_type == "product" && division == $d').params({ d })),
      ),
      S.documentTypeListItem("category").title("Leather categories"),
      S.divider(),
      ...["teamMember", "faq", "certificate", "post", "timelineItem", "testimonial"].map((t) => S.documentTypeListItem(t)),
      S.divider(),
      ...singletons.map((id) => S.listItem().title(id === "homeSettings" ? "Home page" : "Site settings").child(S.document().schemaType(id).documentId(id))),
    ]);

export default defineConfig({
  name: "global-tajar",
  title: "Global Tajar — content",
  basePath: "/studio",
  projectId: sanityEnv.projectId || "missing",
  dataset: sanityEnv.dataset,
  plugins: [structureTool({ structure }), visionTool({ defaultApiVersion: sanityEnv.apiVersion })],
  schema: { types: schemaTypes, templates: (t) => t.filter((x) => !singletons.includes(x.schemaType) && x.schemaType !== "inquiry") },
});
