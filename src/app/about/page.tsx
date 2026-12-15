import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/content/section-heading";
import { Card } from "@/components/ui/card";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "About Me | Duy Anh",
  description: "A Business Statistics student at UEH exploring the intersection of data, business, and technology.",
  pathname: "/about",
});

const interests = [
  { title: "Data & analytics", detail: "Analysis, evidence, and turning information into useful insight." },
  { title: "Technology & AI", detail: "Tools, automation, and the ways technology changes how work gets done." },
  { title: "Business & operations", detail: "The systems, decisions, and needs behind organizations and their work." },
  { title: "Creative thinking", detail: "Connecting ideas across fields and exploring different ways to approach a question." },
];

export default function AboutPage() {
  return (
    <main id="main-content" tabIndex={-1} className="main-content-target mx-auto max-w-site px-page py-16 sm:py-24">
      <header className="max-w-reading">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">About Me</p>
        <h1 className="mt-5 font-editorial text-5xl leading-[1.06] tracking-tight sm:text-6xl">
          Curious mind.<br /><span className="italic text-accent-emphasis">Analytical thinking.</span>
        </h1>
        <p className="mt-7 text-lg leading-8 text-muted">
          I am a Business Statistics student at the University of Economics Ho Chi Minh City (UEH), interested in exploring the intersection of data, business, and technology.
        </p>
      </header>

      <div className="mt-16 grid gap-12 border-t border-border pt-12 md:grid-cols-[0.65fr_1.35fr] md:gap-16 sm:mt-20 sm:pt-16">
        <p className="font-editorial text-2xl leading-snug sm:text-3xl">Understanding beyond the surface.</p>
        <div className="max-w-reading space-y-5 leading-8 text-muted">
          <p>I enjoy understanding how things work, breaking down complex problems, and looking beyond surface-level answers. To me, analytical thinking is not simply about working with numbers. It is about asking better questions, identifying meaningful patterns, and connecting evidence with real-world decisions.</p>
          <p>My interests extend beyond data analytics. I am also curious about artificial intelligence, business operations, entrepreneurship, and the ways technology can create new opportunities.</p>
          <p>I believe that learning should go beyond acquiring knowledge. It should involve experimentation, reflection, making mistakes, and turning what I learn into something tangible.</p>
          <p>This website is where I document that process — my projects, ideas, experiences, and evolving perspectives.</p>
          <p className="font-semibold text-foreground">Curious mind. Analytical thinking.</p>
        </div>
      </div>

      <section aria-labelledby="interest-title" className="editorial-wash mt-16 px-6 py-12 sm:mt-20 sm:px-10 sm:py-16">
        <SectionHeading eyebrow="What I return to" id="interest-title" title="Areas of interest" />
        <div className="grid gap-4 sm:grid-cols-2">
          {interests.map((interest, index) => (
            <Card className="min-h-44" key={interest.title}>
              <div className="flex items-start justify-between gap-4">
                <h2 className="font-editorial text-2xl">{interest.title}</h2>
                <span className="font-editorial text-sm italic text-accent-emphasis">0{index + 1}</span>
              </div>
              <p className="mt-4 text-sm leading-6 text-muted">{interest.detail}</p>
            </Card>
          ))}
        </div>
      </section>

      <section aria-labelledby="focus-title" className="mt-16 border-t border-border pt-12 sm:mt-20 sm:pt-16">
        <SectionHeading eyebrow="For now" id="focus-title" title="Current focus" />
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="bg-accent-soft">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">Questions I am exploring</p>
            <p className="mt-4 font-editorial text-2xl leading-snug">What is changing in data, technology, and business — and what does that make possible?</p>
          </Card>
          <div className="flex flex-col items-start justify-center gap-4 py-2">
            <p className="leading-7 text-muted">This focus is an evolving interest, not a claim of expertise or a finished conclusion. The projects and writing sections will grow as real work is ready to share.</p>
            <Link className="inline-flex min-h-11 items-center rounded-lg text-sm font-semibold underline text-accent-emphasis decoration-accent underline-offset-4 hover:text-muted" href="/projects">Explore projects <span aria-hidden="true" className="ml-2">→</span></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
