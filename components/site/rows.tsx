import { SmartLink } from "@/components/ui/link";

// 목록의 한 줄: 왼쪽에 짧은 라벨(기간·날짜·이름), 오른쪽에 내용.
// 경력·프로젝트·글·연락처가 모두 이 모양이라 페이지를 넘겨도 같은 리듬으로 읽힌다.
export function Rows({ children }: { children: React.ReactNode }) {
  return <ul className="divide-y divide-border">{children}</ul>;
}

const ROW = "flex items-baseline gap-4 py-3";

export function Row({
  label,
  href,
  children,
}: {
  label: string;
  // 있으면 줄 전체가 링크가 된다.
  href?: string;
  children: React.ReactNode;
}) {
  const content = (
    <>
      <span className="w-24 shrink-0 text-sm tabular-nums text-muted-foreground">
        {label}
      </span>
      <div className="min-w-0 flex-1">{children}</div>
    </>
  );

  return (
    <li>
      {href ? (
        <SmartLink
          href={href}
          className={`${ROW} no-underline transition-opacity duration-150 hover:opacity-60`}
        >
          {content}
        </SmartLink>
      ) : (
        <div className={ROW}>{content}</div>
      )}
    </li>
  );
}
