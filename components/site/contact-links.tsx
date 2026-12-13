import { SmartLink } from "@/components/ui/link";
import { CONTACT_LOGOS } from "@/lib/contact-logos";
import { getGitHubData } from "@/lib/github";
import { siteConfig } from "@/lib/site-config";

const CONTACTS = [
  { label: "GitHub", href: siteConfig.social.github.url },
  { label: "Email", href: `mailto:${siteConfig.email}` },
  { label: "Substack", href: siteConfig.social.substack },
] as const;

// 머리 줄 오른쪽의 연락처 로고. 홈과 그 밖의 페이지가 같은 것을 쓴다.
//
// GitHub 로고 옆에는 최근 1년의 기여 수를 붙인다(GitHub 프로필에 보이는 숫자와
// 같다). 토큰이 없거나 GitHub가 답하지 않으면 숫자 없이 로고만 그린다.
export async function ContactLinks() {
  const contributions = (await getGitHubData())?.totalContributions;
  const count = contributions?.toLocaleString("en-US");

  return (
    <nav className="flex items-center gap-4">
      {CONTACTS.map((contact) => {
        // 로고만 보이므로 이름은 여기서 읽힌다.
        const label =
          contact.label === "GitHub" && count
            ? `GitHub, ${count} contributions in the last year`
            : contact.label;

        return (
          <SmartLink
            key={contact.label}
            href={contact.href}
            aria-label={label}
            title={label}
            className="flex items-center gap-1.5 text-fg-muted no-underline transition-colors duration-150 hover:text-fg"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-4">
              <path d={CONTACT_LOGOS[contact.label]} />
            </svg>
            {contact.label === "GitHub" && count && (
              <span aria-hidden className="text-xs tabular-nums">
                {count}
              </span>
            )}
          </SmartLink>
        );
      })}
    </nav>
  );
}
