"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { TrackedLink } from "@/components/analytics/tracked-link";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Projects", "/projects"],
  ["Thoughts", "/thoughts"],
  ["Journey", "/journey"],
  ["Life", "/life"],
  ["Resume", "/resume"],
  ["Contact", "/contact"],
] as const;

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
}

export function PrimaryNavigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  function renderLinks(mobile = false) {
    return links.map(([label, href]) => {
      const active = isActive(pathname, href);
      return (
        <li key={href}>
          {href === "/contact" ? (
            <TrackedLink
              aria-current={active ? "page" : undefined}
            className={`flex min-h-11 items-center rounded-lg px-2 text-sm transition-colors hover:text-foreground focus-visible:outline-offset-2 ${active ? "font-semibold text-foreground" : "text-muted"}`}
              events={[{ name: "contact_link_click" }]}
              href={href}
              onClick={() => mobile && setOpen(false)}
            >
              {label}
            </TrackedLink>
          ) : (
            <Link
              aria-current={active ? "page" : undefined}
              className={`flex min-h-11 items-center rounded-lg px-2 text-sm transition-colors hover:text-foreground focus-visible:outline-offset-2 ${active ? "font-semibold text-foreground" : "text-muted"}`}
              href={href}
              onClick={() => mobile && setOpen(false)}
            >
              {label}
            </Link>
          )}
        </li>
      );
    });
  }

  return (
    <>
      <nav aria-label="Primary" className="hidden lg:block">
        <ul className="flex items-center gap-1">{renderLinks()}</ul>
      </nav>
      <button
        aria-controls="mobile-primary-navigation"
        aria-expanded={open}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:bg-accent-soft lg:hidden"
        onClick={() => setOpen((current) => !current)}
        type="button"
      >
        <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24">
          {open ? (
            <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" />
          )}
        </svg>
      </button>
      <ThemeToggle />
      <nav
        aria-label="Mobile primary"
        className={`basis-full pb-4 lg:hidden ${open ? "block" : "hidden"}`}
        id="mobile-primary-navigation"
      >
        <ul className="mx-auto grid max-w-site grid-cols-2 gap-1 py-3">{renderLinks(true)}</ul>
      </nav>
    </>
  );
}
