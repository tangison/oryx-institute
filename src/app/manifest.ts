import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    lang: "en",
    dir: "ltr",
    name: "Oryx Polytechnic Institute",
    short_name: "Oryx Institute",
    description:
      "Namibian business counselling, primary market research and operating ventures in Windhoek.",
    start_url: "/",
    display: "standalone",
    background_color: "#F7F3EB",
    theme_color: "#71111F",
    categories: ["education", "business", "research"],
    icons: [
      {
        src: "/brand/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/brand/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/brand/oryx-emblem.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
