import { notFound } from "next/navigation";
import { Primitives } from "@/components/gallery/Primitives";
import { Bio } from "@/components/site/bio";
import { Contact } from "@/components/site/contact";
import { HomeDock } from "@/components/site/home-dock";
import { HomeList } from "@/components/site/home-list";
import { HomeText } from "@/components/site/home-text";
import { PostArticle } from "@/components/site/post";
import { Posts } from "@/components/site/posts";
import { Projects } from "@/components/site/projects";
import type { Locale } from "@/lib/i18n";
import { getPostBySlug } from "@/lib/markdown";

// 갤러리는 개발할 때만 여는 작업대다. 후보 화면을 실제 레이아웃·실제 데이터로
// 띄워 놓고 배치를 고른다.
//
// 여기 올리는 것은 갤러리 전용 복사본이 아니라 실제 컴포넌트다. 그래야 고른
// 후보를 프로덕션으로 옮기는 일이 '다시 만들기'가 아니라 실제 페이지가 그
// 컴포넌트를 불러오게 바꾸는 한 줄이 된다.
export interface GalleryView {
  // /gallery/<id>의 주소.
  id: string;
  title: string;
  render: (locale: Locale) => React.ReactNode;
}

export const GALLERY_VIEWS: readonly GalleryView[] = [
  {
    id: "home-text",
    title: "Home A",
    render: (locale) => <HomeText locale={locale} />,
  },
  {
    id: "home-dock",
    title: "Home B",
    render: (locale) => <HomeDock locale={locale} />,
  },
  {
    id: "home-list",
    title: "Home C",
    render: (locale) => <HomeList locale={locale} />,
  },
  {
    id: "bio",
    title: "Bio",
    render: (locale) => <Bio locale={locale} />,
  },
  {
    id: "projects",
    title: "Project",
    render: (locale) => <Projects locale={locale} />,
  },
  {
    id: "posts",
    title: "Post",
    render: (locale) => <Posts locale={locale} />,
  },
  {
    id: "article",
    title: "Article",
    render: () => <ArticleSample />,
  },
  {
    id: "contact",
    title: "Contact",
    render: () => <Contact />,
  },
  {
    id: "primitives",
    title: "UI",
    render: (locale) => <Primitives locale={locale} />,
  },
];

// 글 화면의 표본. 발행된 글 가운데 소제목, 인용문, 번호 목록, 구분선이 모두
// 들어 있는 한 편을 띄운다.
async function ArticleSample() {
  const post = await getPostBySlug("ai-leverage-mindset");
  if (!post) notFound();
  return <PostArticle post={post} />;
}

// 프로덕션에서는 갤러리 주소가 전부 404다. 갤러리의 모든 페이지가 맨 먼저 부른다.
export function devOnly() {
  if (process.env.NODE_ENV === "production") notFound();
}
