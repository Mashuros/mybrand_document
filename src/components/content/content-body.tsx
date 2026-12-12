import type { ReactNode } from "react";

export function ContentBody({ children }: { children: ReactNode }) {
  return (
    <div className="content-body max-w-reading text-base leading-8 text-foreground sm:text-lg">
      {children}
    </div>
  );
}
