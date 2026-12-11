import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Duy Anh",
  description: "Contact and collaboration information.",
};

export default function ContactPage() {
  return (
    <main className="mx-auto min-h-[60vh] max-w-site px-page py-16 sm:py-24">
      <header className="max-w-reading">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Contact</p>
        <h1 className="mt-4 font-editorial text-5xl leading-tight sm:text-6xl">Start a conversation.</h1>
        <p className="mt-5 text-lg leading-8 text-muted">Ideas, thoughtful questions, and possible collaborations are welcome.</p>
      </header>
      <div className="mt-12 max-w-3xl border-t border-border pt-8">
        <p className="font-editorial text-2xl">No contact details have been published yet.</p>
        <p className="mt-3 leading-7 text-muted">Contact links will be added when public channels have been approved for sharing.</p>
      </div>
    </main>
  );
}
