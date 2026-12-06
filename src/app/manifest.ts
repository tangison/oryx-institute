import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Oryx Polytechnic Institute",
    short_name: "Oryx Institute",
    description:
      "Namibian business counselling, primary market research and operating ventures in Windhoek.",
    start_url: "/",
    display: "standalone",
    background_color: "#F7F3EB",
    theme_color: "#71111F",
    icons: [
      {
        src: "/brand/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/brand/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/brand/oryx-emblem.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
