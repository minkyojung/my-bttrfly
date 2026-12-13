import type { MetadataRoute } from "next";
import { getAllPosts, getEnglishPosts } from "@/lib/markdown";
import { siteConfig, englishPostUrl, postUrl } from "@/lib/site-config";
import { LOCALES, localePath } from "@/lib/i18n";

// 로케일마다 존재하는 화면. 글(/posts)은 기본 로케일에만 있으므로 여기 들어오지
// 않고 아래에서 따로 싣는다.
// /about은 홈으로 넘기는 주소만 남았으므로 싣지 않는다.
const LOCALIZED_PATHS = ["/", "/writing"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const all = await getAllPosts();
  const posts = all.filter((p) => !p.external);
  const english = await getEnglishPosts();
  const now = new Date();

  const localized = LOCALIZED_PATHS.flatMap((path) =>
    LOCALES.map((locale) => ({
      url: `${siteConfig.url}${localePath(locale, path)}`,
      lastModified: now,
      changeFrequency: (path === "/" ? "weekly" : "monthly") as
        | "weekly"
        | "monthly",
      priority: path === "/" ? 1 : 0.8,
      alternates: {
        languages: Object.fromEntries(
          LOCALES.map((l) => [l, `${siteConfig.url}${localePath(l, path)}`])
        ),
      },
    }))
  );

  return [
    ...localized,
    ...english.map((post) => ({
      url: englishPostUrl(post.slug),
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...posts.map((post) => ({
      url: postUrl(post.slug),
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
