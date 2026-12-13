import { DEFAULT_LOCALE, localePath } from "@/lib/i18n";
import { getAllPosts } from "@/lib/markdown";
import { postPath } from "@/lib/site-config";
import { PageShell } from "./page-shell";
import { Row, Rows } from "./rows";

// 글 목록. 날짜와 제목만 — 미리보기·썸네일·분류는 싣지 않는다.
//
// locale을 받지 않는다: 글은 기본 로케일에만 있어 어느 언어로 열어도 같은 목록이다.
export async function Posts() {
  // 초안을 빼고 최신순으로 온다.
  const posts = await getAllPosts();

  return (
    <PageShell title="Post">
      <Rows>
        {posts.map((post) => (
          <Row
            key={post.slug}
            // YYYY-MM-DD를 그대로 쓴다. 길이가 늘 같아 라벨 칸에서 줄이 바뀌지 않고
            // 위아래로 맞으며, 로케일마다 달라질 것도 없다.
            label={post.date}
            // 본문이 다른 곳에 있는 글(external)은 원문으로 바로 보낸다.
            href={post.external ?? localePath(DEFAULT_LOCALE, postPath(post.slug))}
          >
            {post.title}
          </Row>
        ))}
      </Rows>
    </PageShell>
  );
}
