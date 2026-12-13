// 데이터 문장 속의 표시 두 가지를 읽는다: **이름**과 [말](주소).
//
// 같은 문장이 화면(밝게 그린 이름, 링크)과 기계가 읽는 문서(llms.txt, 표시를 걷어낸
// 글자)로 함께 나간다. 표기를 읽는 곳이 둘이면 한쪽만 고치게 되므로 여기 하나만 둔다.
export type Mark =
  | { type: "text"; text: string }
  | { type: "strong"; text: string }
  | { type: "link"; text: string; href: string };

const MARK = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/;
const LINK = /^\[([^\]]+)\]\(([^)]+)\)$/;

export function parseMarks(text: string): Mark[] {
  return text
    .split(MARK)
    .filter((part) => part !== "")
    .map((part) => {
      const link = part.match(LINK);
      if (link) return { type: "link", text: link[1], href: link[2] };
      if (part.startsWith("**") && part.endsWith("**")) {
        return { type: "strong", text: part.slice(2, -2) };
      }
      return { type: "text", text: part };
    });
}

// 표시를 걷어낸 글자. 링크는 `말 (주소)`로 풀고, 사이트 안 경로(/writing)는
// baseUrl을 붙여 어디서 읽어도 열리는 주소로 만든다.
export function toPlainText(text: string, baseUrl: string): string {
  return parseMarks(text)
    .map((mark) => {
      if (mark.type !== "link") return mark.text;
      const href = mark.href.startsWith("/") ? `${baseUrl}${mark.href}` : mark.href;
      return `${mark.text} (${href})`;
    })
    .join("");
}
