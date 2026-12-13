import Link from "next/link";
import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
  href?: string;
  label?: string;
  maskContent?: boolean;
};

const styles =
  "rounded-2xl border border-border bg-surface p-6 transition-[border-color,background-color,transform] duration-150";

export function Card({ children, className = "", href, label, maskContent = false }: CardProps) {
  if (href) {
    return (
      <Link
        aria-label={label}
        className={`${styles} block hover:-translate-y-0.5 hover:border-accent ${className}`}
        data-clarity-mask={maskContent ? "true" : undefined}
        href={href}
      >
        {children}
      </Link>
    );
  }

  return <article className={`${styles} ${className}`} data-clarity-mask={maskContent ? "true" : undefined}>{children}</article>;
}
