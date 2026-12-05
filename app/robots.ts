import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Do NOT block /_next/ — Google needs the CSS/JS there to render pages.
      disallow: ["/api/", "/admin", "/learning"],
    },
    sitemap: "https://arutechconsultancy.com/sitemap.xml",
  };
}
