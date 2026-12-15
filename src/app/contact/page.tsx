import Link from "next/link";
import type { Metadata } from "next";
import { Card } from "@/components/ui/card";
import { approvedContactLinks, getValidContactLinks } from "@/lib/content/contact-links";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Contact | Duy Anh",
  description: "Contact and collaboration information.",
  pathname: "/contact",
});

export default function ContactPage() {
  const contact = getValidContactLinks(approvedContactLinks);
  const hasContact = Boolean(contact.email || contact.profiles.length);

  return (
    <main id="main-content" tabIndex={-1} className="main-content-target mx-auto min-h-[60vh] max-w-site px-page py-16 sm:py-24">
      <header className="max-w-reading">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Contact</p>
        <h1 className="mt-4 font-editorial text-5xl leading-tight sm:text-6xl">Start a conversation.</h1>
        <p className="mt-5 text-lg leading-8 text-muted">A place to begin a conversation about ideas or possible collaboration.</p>
      </header>
      <div className="mt-12 max-w-3xl border-t border-border pt-8">
        {hasContact ? (
          <Card>
            <h2 className="font-editorial text-2xl">Get in touch</h2>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              {contact.email ? (
                <li><Link className="inline-flex min-h-11 items-center rounded-sm break-all underline text-accent-emphasis decoration-accent underline-offset-4" href={"mailto:" + contact.email}>{contact.email}</Link></li>
              ) : null}
              {contact.profiles.map((profile) => (
                <li key={profile.href}>
                  <Link className="inline-flex min-h-11 items-center rounded-sm underline text-accent-emphasis decoration-accent underline-offset-4" href={profile.href} rel="noreferrer" target="_blank">
                    {profile.label} <span aria-hidden="true" className="ml-2">↗</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        ) : (
          <div>
            <p className="font-editorial text-2xl">No contact details have been published yet.</p>
            <p className="mt-3 leading-7 text-muted">Email and profile links will appear here when public channels have been approved for sharing.</p>
          </div>
        )}
      </div>
    </main>
  );
}
