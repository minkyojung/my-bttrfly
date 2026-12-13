import { notFound, redirect } from "next/navigation";
import { getAllPosts, getPostBySlug } from "@/lib/markdown";
import { PostArticle } from "@/components/site/post";
import { JsonLd } from "@/components/JsonLd";
import { blogPostingSchema, postUrl } from "@/lib/site-config";
import { DEFAULT_LOCALE } from "@/lib/i18n";
import type { Metadata } from "next";

// 글은 사실상 한국어 콘텐츠라 기본 로케일에만 존재한다. locale까지 직접 돌려주고
// dynamicParams를 끄면 /en/posts/* 는 생성되지도, 요청 시 만들어지지도 않는다.
export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ locale: DEFAULT_LOCALE, slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Not found" };

  const description = post.summary ?? post.preview;
  const canonical = post.external ?? post.canonical ?? postUrl(post.slug);

  return {
    title: post.title,
    description,
    alternates: { canonical },
    robots: post.external ? { index: false, follow: true } : undefined,
    openGraph: {
      title: post.title,
      description,
      type: "article",
      publishedTime: post.date,
      url: canonical,
    },
  };
}

export default async function Post({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  // 외부 발행 글: 목록에서는 원문으로 직접 링크되지만, 옛 링크/검색 유입은
  // 이 경로로 들어오므로 원문으로 리다이렉트한다.
  if (post.external) redirect(post.external);

  return (
    <>
      <JsonLd
        data={blogPostingSchema({
          title: post.title,
          slug: post.slug,
          date: post.date,
          description: post.summary ?? post.preview,
        })}
      />
      <PostArticle post={post} />
    </>
  );
}
