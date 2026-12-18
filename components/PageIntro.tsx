import type { ReactNode } from "react";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  intro?: string;
  children?: ReactNode;
};

export function PageIntro({ eyebrow, title, intro, children }: PageIntroProps) {
  return (
    <header className="page-intro wrap">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {intro ? <p className="page-intro-copy">{intro}</p> : null}
      {children}
    </header>
  );
}
