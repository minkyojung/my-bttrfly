import { SmartLink } from "@/components/ui/link";
import { CONTACT_LOGOS } from "@/lib/contact-logos";
import { siteConfig } from "@/lib/site-config";

const CONTACTS = [
  { label: "GitHub", href: siteConfig.social.github.url },
  { label: "Email", href: `mailto:${siteConfig.email}` },
  { label: "Substack", href: siteConfig.social.substack },
] as const;

// 머리 줄 오른쪽의 연락처 로고. 홈과 그 밖의 페이지가 같은 것을 쓴다.
export function ContactLinks() {
  return (
    <nav className="flex gap-4">
      {CONTACTS.map((contact) => (
        <SmartLink
          key={contact.label}
          href={contact.href}
          // 로고만 보이므로 이름은 여기서 읽힌다.
          aria-label={contact.label}
          className="text-fg-muted transition-colors duration-150 hover:text-fg"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-4">
            <path d={CONTACT_LOGOS[contact.label]} />
          </svg>
        </SmartLink>
      ))}
    </nav>
  );
}
