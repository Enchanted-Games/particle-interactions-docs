import { SidebarType } from "@viteplus/versions";

export const latest: string = "v0.11";

export const sidebars: SidebarType = {
  // root used for latest version and default for versions without a custom navbar
  root: [
    {
      items: [
        { text: "About", link: "/about" },
        { text: "Current features", link: "/mod-features" },
      ],
    },
    {
      text: "Resourcepack Docs",
      base: "/rp/",
      items: [
        { text: "Introduction", link: "introduction" },
        { text: "Upgrading to v0.11", link: "upgrading" },
        { text: "Particle overrides", link: "particle-overrides" },
        { text: "Particle origins", link: "particle-origins" },
        { text: "Particle emitter rules", link: "particle-emitters" },
        { text: "Particle emitter types", link: "particle-emitter-types" },
        { text: "Object lists", link: "object-lists" },
        { text: "Object predicates", link: "object-predicates" },
        { text: "Particle definitions", link: "particle-definitions" },
        { text: "Particle appearances", link: "particle-appearances" },
        { text: "Events", link: "events" },
        { text: "Particle palettes", link: "palette-overrides" },
        { text: "Pack.mcmeta additions", link: "pack-mcmeta-additions" },
      ],
    },
  ],
  "v0.10": [
    {
      text: "Resourcepack Docs",
      base: "/rp/",
      items: [
        { text: "Introduction", link: "introduction" },
        { text: "Particle overrides", link: "particle-overrides" },
        { text: "Particle origins", link: "particle-origins" },
        { text: "Particle emitter rules", link: "particle-emitters" },
        { text: "Particle emitter types", link: "particle-emitter-types" },
        { text: "Object lists", link: "object-lists" },
        { text: "Object predicates", link: "object-predicates" },
        { text: "Particle definitions", link: "particle-definitions" },
        { text: "Particle appearances", link: "particle-appearances" },
        { text: "Events", link: "events" },
        { text: "Particle palettes", link: "palette-overrides" },
        { text: "Pack.mcmeta additions", link: "pack-mcmeta-additions" },
      ],
    },
  ]
};
