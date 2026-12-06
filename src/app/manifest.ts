import type { MetadataRoute } from "next";
import { SITE_METADATA } from "@/lib/constants";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_METADATA.title,
    short_name: "Attaulla & Amera",
    description: SITE_METADATA.description,
    start_url: "/",
    display: "standalone",
    background_color: "#FFFDF5",
    theme_color: "#702334",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
