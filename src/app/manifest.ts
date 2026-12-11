import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "BIIN",
    short_name: "BIIN",
    description: "Digital possibilities",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f7f7",
    theme_color: "#741019",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
