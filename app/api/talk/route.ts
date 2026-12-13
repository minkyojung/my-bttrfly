import { createConversation } from "@/lib/tavus";
import { DEFAULT_LOCALE, isLocale } from "@/lib/i18n";

// 통화 버튼(components/TalkButton.tsx)을 누를 때마다 대화방을 하나 만든다.
// 화면이 아니라서 app/[locale] 밖에 있고, middleware도 이 경로는 건드리지 않는다.
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const locale =
    typeof body?.locale === "string" && isLocale(body.locale)
      ? body.locale
      : DEFAULT_LOCALE;

  const url = await createConversation(locale);
  if (!url) return Response.json({ error: "unavailable" }, { status: 503 });
  return Response.json({ url });
}
