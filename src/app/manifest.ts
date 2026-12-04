import type { MetadataRoute } from "next";
import { siteDescription, siteName } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteName} — More than coffee`,
    short_name: "444 CAFÉ",
    description: siteDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#F6F0E2",
    theme_color: "#24160F",
    lang: "es-CO",
    icons: [
      {
        src: "/brand/444-emblem.png",
        sizes: "any",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
