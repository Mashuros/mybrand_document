import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume | Duy Anh",
  description: "Resume and professional summary.",
};

export default function ResumePage() {
  return (
    <main className="mx-auto min-h-[60vh] max-w-site px-page py-16 sm:py-24">
      <header className="max-w-reading">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Professional profile</p>
        <h1 className="mt-4 font-editorial text-5xl leading-tight sm:text-6xl">Resume</h1>
        <p className="mt-5 text-lg leading-8 text-muted">A concise overview of experience and capabilities, supported by real work.</p>
      </header>
      <div className="mt-12 max-w-3xl border-t border-border pt-8">
        <p className="font-editorial text-2xl">No resume has been published yet.</p>
        <p className="mt-3 leading-7 text-muted">This page will be updated when an approved resume is ready to share.</p>
      </div>
    </main>
  );
}
