import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { SmartLink } from "@/components/ui/link";
import { localePath, type Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";
import { ContactLinks } from "./contact-links";

// 홈 밖의 페이지 맨 위에 놓는 줄. 홈 목록(home-list.tsx)의 머리와 같은 자리에
// 같은 모양으로 놓여, 홈에서 글로 넘어가도 이름과 로고가 움직이지 않는다.
//
// 홈과 다른 점은 하나다: 여기서는 이름이 제목(h1)이 아니라 홈으로 가는 링크다.
// 이 페이지의 제목은 글 제목이다.
export function SiteHeader({ locale }: { locale: Locale }) {
  return (
    <header className="flex items-center justify-between">
      <SmartLink
        href={localePath(locale, "/")}
        className="flex items-center gap-3 font-medium text-fg no-underline transition-opacity duration-150 hover:opacity-60"
      >
        {/* 이름이 바로 옆에 있으니 사진은 장식이다 — alt를 비운다. */}
        <Avatar className="size-5">
          <AvatarImage src="/images/profile.png" alt="" className="object-cover" />
          <AvatarFallback className="text-[9px] text-fg-muted">MJ</AvatarFallback>
        </Avatar>
        {/* 홈과 같이 영어로 적는다. */}
        {siteConfig.displayName.en}
      </SmartLink>
      <ContactLinks />
    </header>
  );
}
