import { getArticles } from "@/services/api/articles";
import { routing } from "@/i18n/routing";
import { SITE_URL } from "@/services/seo";
import type { MetadataRoute } from "next";

const staticPaths = [
  "",
  "/about",
  "/contact",
  "/events",
  "/news",
  "/partners",
  "/privacy",
  "/team",
];

const galleryPaths = [
  ["/en/galleries", "/pt-BR/galerias"],
  [
    "/en/galleries/career-readiness-2026",
    "/pt-BR/galerias/career-readiness-2026",
  ],
  ["/en/galleries/linkedin-coach-2026", "/pt-BR/galerias/linkedin-coach-2026"],
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = routing.locales.flatMap((locale) =>
    staticPaths.map((path) => ({
      url: `${SITE_URL}/${locale}${path}`,
    })),
  );
  const articlePages = routing.locales.flatMap((locale) =>
    getArticles(locale).map((article) => ({
      ...(article.date ? { lastModified: new Date(article.date) } : {}),
      url: `${SITE_URL}/${locale}/news/${article.slug}`,
    })),
  );

  const galleryPages = galleryPaths.flatMap(([enPath, ptPath]) => {
    const languages = {
      en: `${SITE_URL}${enPath}`,
      "pt-BR": `${SITE_URL}${ptPath}`,
      "x-default": `${SITE_URL}${enPath}`,
    };

    return [enPath, ptPath].map((path) => ({
      alternates: { languages },
      url: `${SITE_URL}${path}`,
    }));
  });

  return [...staticPages, ...articlePages, ...galleryPages];
}
