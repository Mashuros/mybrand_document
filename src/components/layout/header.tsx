import Link from "next/link";
import { PrimaryNavigation } from "@/components/navigation/primary-navigation";

export function Header() {
  return (
    <header className="site-header relative z-20 bg-background">
      <div className="site-header-inner mx-auto flex min-h-20 max-w-site flex-wrap items-center justify-between gap-x-4 px-page">
        <Link
          aria-label="Duy Anh — Home"
          className="site-wordmark shrink-0 font-editorial tracking-tight"
          href="/"
        >
          Duy Anh<span aria-hidden="true">.</span>
        </Link>
        <PrimaryNavigation />
      </div>
    </header>
  );
}
