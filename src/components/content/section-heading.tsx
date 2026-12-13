import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  id?: string;
};

export function SectionHeading({ eyebrow, title, children, id }: SectionHeadingProps) {
  return (
    <div className="mb-7 flex flex-col gap-3 sm:mb-9 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow ? (
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">{eyebrow}</p>
        ) : null}
        <h2 className="mt-2 font-editorial text-3xl leading-tight sm:text-4xl" id={id}>
          {title}
        </h2>
      </div>
      {children}
    </div>
  );
}
