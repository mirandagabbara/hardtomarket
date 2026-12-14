import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Hard to Market",
    short_name: "Hard to Market",
    description: "Marketing agency for RUO peptide brands and other high-risk categories.",
    start_url: "/",
    display: "browser",
    background_color: "#08090A",
    theme_color: "#08090A",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }, { src: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  };
}
