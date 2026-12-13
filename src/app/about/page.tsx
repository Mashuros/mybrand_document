import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/content/section-heading";
import { Card } from "@/components/ui/card";
import { Tag } from "@/components/ui/tag";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "About | Duy Anh",
  description: "An introduction to Duy Anh’s interests, direction, and guiding values.",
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
    <main className="mx-auto max-w-site px-page py-16 sm:py-24">
      <header className="max-w-reading">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">About</p>
        <h1 className="mt-5 font-editorial text-5xl leading-[1.06] tracking-tight sm:text-6xl">
          Curious mind.<br /><span className="italic text-accent-emphasis">Analytical thinking.</span>
        </h1>
        <p className="mt-7 text-lg leading-8 text-muted">
          I am interested in how data, business, technology, and creative thinking can inform one another — and in the questions that appear when the world changes.
        </p>
      </header>

      <div className="mt-16 grid gap-12 border-t border-border pt-12 md:grid-cols-[0.65fr_1.35fr] md:gap-16 sm:mt-20 sm:pt-16">
        <p className="font-editorial text-2xl leading-snug sm:text-3xl">A direction that stays open to learning.</p>
        <div className="max-w-reading space-y-5 leading-8 text-muted">
          <p>This site is a record of ideas, experiments, and learning as they take shape. It is not meant to reduce a person to one title or a finished list of credentials.</p>
          <p>A continuing area of interest is how change affects data analysis and the wider technology and business environment. I am drawn to understanding the foundations of a problem, what is changing, why it is changing, and what needs or possibilities might follow.</p>
          <p>That exploration is ongoing. The aim is to ask better questions and test ideas thoughtfully, not to claim that every answer is already known.</p>
        </div>
      </div>

      <section aria-labelledby="interest-title" className="mt-16 border-t border-border pt-12 sm:mt-20 sm:pt-16">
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

      <section aria-labelledby="values-title" className="mt-16 grid gap-8 border-t border-border pt-12 md:grid-cols-[0.65fr_1.35fr] md:gap-16 sm:mt-20 sm:pt-16">
        <SectionHeading eyebrow="A working philosophy" id="values-title" title="What guides me" />
        <div className="max-w-reading">
          <blockquote className="border-l-2 border-accent pl-5 font-editorial text-2xl leading-snug sm:text-3xl">
            “Stay committed to what you believe in, and pursue what you truly want to do.”
          </blockquote>
          <p className="mt-6 leading-7 text-muted">For me, conviction can sit alongside curiosity: stay committed to values and goals, while remaining willing to change methods or revise a view when new evidence gives reason to.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Think independently", "Understand deeply", "Stay curious", "Reflect", "Adapt"].map((value) => <Tag key={value}>{value}</Tag>)}
          </div>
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
            <Link className="inline-flex min-h-11 items-center rounded-lg text-sm font-semibold underline decoration-accent underline-offset-4 hover:text-muted" href="/projects">Explore projects <span aria-hidden="true" className="ml-2">→</span></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
