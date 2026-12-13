import { Container } from "@/components/ui/container";

// 새 페이지가 모두 쓰는 틀. 폭·위아래 여백·글자의 기본값(크기, 굵기, 자간)을
// 여기 한 곳에서만 정한다 — 페이지마다 따로 적으면 반드시 조금씩 어긋난다.
//
// break-keep: 한글이 낱말 가운데서 줄바꿈되지 않게 한다.
//
// 굵기와 자간을 여기서 다시 정하는 이유: body의 기본값(600, -0.03em)은 예전
// 화면들이 기대고 있어 아직 건드리지 않는다. 예전 화면을 정리할 때 body로 올린다.
export function PageShell({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen break-keep bg-background pb-24 pt-24 font-sans text-base font-normal leading-relaxed tracking-normal text-foreground">
      <Container>
        {title && (
          <h1 className="mb-10 text-2xl font-semibold tracking-tight">{title}</h1>
        )}
        {children}
      </Container>
    </main>
  );
}
