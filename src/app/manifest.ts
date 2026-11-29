import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Pop Culture — Slow-Roasted Makhana Snacks",
    short_name: "Pop Culture",
    description:
      "Slow-roasted popped lotus seeds (makhana) in bold signature flavours. The coolest way to snack better.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFF8EE",
    theme_color: "#D73B3A",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
