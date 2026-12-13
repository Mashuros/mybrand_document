import Link from "next/link";
import { PrimaryNavigation } from "@/components/navigation/primary-navigation";

export function Header() {
  return (
    <header className="relative z-20 border-b border-border bg-background">
      <div className="mx-auto flex min-h-20 max-w-site flex-wrap items-center justify-between gap-x-4 px-page">
        <Link
          aria-label="Duy Anh — Home"
          className="shrink-0 font-editorial text-xl tracking-tight sm:text-2xl"
          href="/"
        >
          Duy Anh
        </Link>
        <PrimaryNavigation />
      </div>
    </header>
  );
}
