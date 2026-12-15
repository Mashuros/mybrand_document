import Link from "next/link";
import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
  href?: string;
  label?: string;
};

const styles =
  "editorial-card rounded-2xl border border-border bg-surface p-6 transition-[border-color,background-color] duration-150";

export function Card({ children, className = "", href, label }: CardProps) {
  if (href) {
    return (
      <Link
        aria-label={label}
        className={`${styles} editorial-card-link block ${className}`}
        href={href}
      >
        {children}
      </Link>
    );
  }

  return <article className={`${styles} ${className}`}>{children}</article>;
}
