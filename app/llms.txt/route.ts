import { getAllPosts } from "@/lib/markdown";
import { siteConfig, postUrl } from "@/lib/site-config";
import { aboutContent, MACHINE_LOCALE } from "@/lib/about-content";
import { toPlainText } from "@/lib/markup";
import { PROJECTS } from "@/lib/projects";
import { WORK } from "@/lib/work";

export const dynamic = "force-static";

function formatPostLine(input: {
  title: string;
  url: string;
  date: string;
  summary?: string;
}): string {
  const head = `- [${input.title}](${input.url}) (${input.date})`;
  return input.summary ? `${head}\n  ${input.summary}` : head;
}

export async function GET() {
  const posts = await getAllPosts();
  const selfHosted = posts.filter((p) => !p.external);
  const external = posts.filter((p) => p.external);

  const sections: string[] = [];

  sections.push(`# ${siteConfig.name}`);
  sections.push("");
  sections.push(`> ${siteConfig.description}`);
  sections.push("");
  // 홈과 같은 데이터를 읽는다 — 화면과 이 문서가 서로 다른 말을 하지 않게.
  sections.push("## About");
  for (const line of aboutContent.aboutMe) {
    sections.push(`- ${toPlainText(line, siteConfig.url)}`);
  }
  sections.push(`- ${aboutContent.status}`);
  sections.push("");

  sections.push("## Work");
  for (const work of WORK) {
    const role = work.role ? `, ${work.role[MACHINE_LOCALE]}` : "";
    const metric = work.metric ? ` (${work.metric})` : "";
    sections.push(`- ${work.period}: ${work.name[MACHINE_LOCALE]}${role}${metric}`);
    for (const line of work.description ?? []) {
      sections.push(`  - ${toPlainText(line, siteConfig.url)}`);
    }
  }
  sections.push("");

  sections.push("## Projects");
  for (const project of PROJECTS) {
    const name = project.href?.startsWith("http")
      ? `[${project.name}](${project.href})`
      : project.name;
    sections.push(`- ${name}: ${project.summary[MACHINE_LOCALE]}`);
    for (const line of project.details ?? []) {
      sections.push(`  - ${toPlainText(line, siteConfig.url)}`);
    }
  }
  sections.push("");

  sections.push("## Stack");
  sections.push(aboutContent.stack.join(", "));
  sections.push("");

  sections.push("## Currently exploring");
  sections.push(aboutContent.exploring[MACHINE_LOCALE].join(", "));
  sections.push("");

  if (selfHosted.length > 0) {
    sections.push("## Writing (on this site)");
    for (const post of selfHosted) {
      sections.push(
        formatPostLine({
          title: post.title,
          url: postUrl(post.slug),
          date: post.date,
          summary: post.summary,
        })
      );
    }
    sections.push("");
  }

  if (external.length > 0) {
    sections.push("## Writing (external)");
    for (const post of external) {
      sections.push(
        formatPostLine({
          title: post.title,
          url: post.external!,
          date: post.date,
          summary: post.summary,
        })
      );
    }
    sections.push("");
  }

  sections.push("## Links");
  sections.push(`- Twitter: ${siteConfig.social.twitter.url}`);
  sections.push(`- GitHub: ${siteConfig.social.github.url}`);
  sections.push(`- Substack: ${siteConfig.social.substack}`);
  sections.push(`- Disquiet: ${siteConfig.social.disquiet}`);
  sections.push(`- Email: ${siteConfig.email}`);
  sections.push("");

  return new Response(sections.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
