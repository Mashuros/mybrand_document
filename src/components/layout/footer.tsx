import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-site flex-col gap-4 px-page py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>Personal website</p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li><Link className="inline-flex min-h-11 items-center rounded-sm hover:text-foreground" href="/resume">Resume</Link></li>
            <li><Link className="inline-flex min-h-11 items-center rounded-sm hover:text-foreground" href="/contact">Contact</Link></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
