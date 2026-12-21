import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.shortName,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#2fbf0a",
    icons: [{ src: "/favicon.png", sizes: "512x512", type: "image/png", purpose: "any" }],
  };
}
