import Link from "next/link";
import Image from "next/image";
import { EmptyCollection } from "@/components/content/empty-collection";
import { SectionHeading } from "@/components/content/section-heading";
import { Card } from "@/components/ui/card";
import { Tag } from "@/components/ui/tag";

const explorations = [
  {
    number: "01",
    title: "Data & analytics",
    description: "How evidence and analysis can help make sense of complex questions.",
    tags: ["Data", "Analysis"],
  },
  {
    number: "02",
    title: "Technology & AI",
    description: "How new tools and changing technology create questions worth exploring.",
    tags: ["Technology", "AI"],
  },
  {
    number: "03",
    title: "Business & creative thinking",
    description: "Connections between how organizations work, emerging needs, and new ideas.",
    tags: ["Business", "Ideas"],
  },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-site px-page">
      <section aria-labelledby="home-title" className="grid min-h-[min(740px,calc(100svh-5rem))] items-center gap-10 py-16 sm:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:gap-8 lg:py-24">
        <div className="relative z-10 max-w-reading">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Personal website</p>
          <h1 className="mt-5 font-editorial text-5xl leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl" id="home-title">
            Curious mind.<br />
            <span className="italic text-accent-emphasis">Analytical thinking.</span>
          </h1>
          <div className="mt-7 max-w-xl space-y-3 text-base leading-8 text-muted sm:text-lg">
            <p>Exploring the connections between Data, Business, and Technology.</p>
            <p>I am interested in understanding how things work, questioning assumptions, and turning ideas into meaningful work.</p>
            <p>This is my personal space to document what I learn, what I build, what I believe, and how I grow along the way.</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-on-accent transition-[filter,transform] hover:-translate-y-0.5 hover:brightness-95" href="/about">
              More about me
            </Link>
            <Link className="inline-flex min-h-12 items-center justify-center rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold transition-colors hover:bg-accent-soft" href="/projects">
              Explore projects
            </Link>
          </div>
        </div>
        <div className="portrait-art-frame relative mx-auto aspect-[3/4] w-full max-w-[29rem] lg:ml-auto">
          <svg aria-hidden="true" className="portrait-orbit absolute -inset-5 z-0 h-[calc(100%+2.5rem)] w-[calc(100%+2.5rem)] overflow-visible" fill="none" viewBox="0 0 440 560">
            <path d="M 10 325 C 2 279 16 238 55 218 C 85 202 87 146 109 106 C 142 47 209 22 285 39 C 366 57 426 108 430 182 C 433 228 399 255 386 285 C 373 316 370 352 391 378" stroke="var(--accent)" strokeLinecap="round" strokeOpacity=".72" strokeWidth="1.6" />
            <path d="M 423 46 L 427 56 L 437 60 L 427 64 L 423 74 L 419 64 L 409 60 L 419 56 Z" fill="var(--accent)" />
          </svg>
          <div className="absolute left-1/2 top-1/2 z-10 aspect-[4/5] w-[90%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[2rem] border border-border bg-surface">
            <Image
              alt="Portrait of Duy Anh wearing glasses and a white shirt"
              className="origin-[50%_36%] scale-[1.3] object-cover object-[center_42%]"
              fill
              priority
              sizes="(max-width: 640px) 90vw, (max-width: 1024px) 42vw, 26rem"
              src="/images/duy-anh-portrait-vertical.webp"
            />
            <span aria-hidden="true" className="portrait-art-overlay" />
          </div>
        </div>
      </section>

      <section aria-labelledby="about-preview" className="editorial-wash my-6 px-6 py-12 sm:px-10 sm:py-14">
        <SectionHeading eyebrow="A little context" id="about-preview" title="The person behind the work" />
        <div className="grid gap-8 md:grid-cols-[0.75fr_1.25fr] md:gap-16">
          <p className="font-editorial text-2xl leading-snug sm:text-3xl">A perspective shaped by curiosity, independent thought, and reflection.</p>
          <div className="max-w-reading">
            <p className="leading-8 text-muted">This is a place to document how ideas develop, what I am learning, and how different fields connect. It is meant to grow with the work and questions that matter over time.</p>
            <Link className="mt-5 inline-flex min-h-11 items-center rounded-lg text-sm font-semibold underline text-accent-emphasis decoration-accent underline-offset-4 hover:text-muted" href="/about">Read the full introduction <span aria-hidden="true" className="ml-2">→</span></Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="exploring-title" className="py-16 sm:py-20">
        <SectionHeading eyebrow="Questions, not credentials" id="exploring-title" title="Areas of exploration">
          <p className="max-w-sm text-sm leading-6 text-muted">An ongoing interest in understanding change and the opportunities it may create.</p>
        </SectionHeading>
        <div className="grid gap-4 md:grid-cols-3">
          {explorations.map((item) => (
            <Card className="flex min-h-56 flex-col" key={item.number}>
              <span className="font-editorial text-sm italic text-accent-emphasis">{item.number}</span>
              <h3 className="mt-5 font-editorial text-2xl">{item.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-6 text-muted">{item.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {item.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section aria-labelledby="projects-title" className="editorial-wash my-6 px-6 py-12 sm:px-10 sm:py-14">
        <SectionHeading eyebrow="Work & experiments" id="projects-title" title="Selected projects">
          <Link className="inline-flex min-h-11 items-center rounded-lg text-sm font-semibold hover:text-muted" href="/projects">All projects <span aria-hidden="true" className="ml-2">→</span></Link>
        </SectionHeading>
        <EmptyCollection collection="projects" description="Projects and research will appear here when there is work ready to share." href="/projects" />
      </section>

      <section aria-labelledby="thoughts-title" className="py-16 sm:py-20">
        <SectionHeading eyebrow="Notes & perspectives" id="thoughts-title" title="Recent thoughts">
          <Link className="inline-flex min-h-11 items-center rounded-lg text-sm font-semibold hover:text-muted" href="/thoughts">All thoughts <span aria-hidden="true" className="ml-2">→</span></Link>
        </SectionHeading>
        <EmptyCollection collection="thoughts" description="Writing will appear here as ideas and learning notes are ready to share." href="/thoughts" />
      </section>

      <section aria-labelledby="journey-title" className="editorial-wash my-6 px-6 py-12 sm:px-10 sm:py-14">
        <SectionHeading eyebrow="Learning over time" id="journey-title" title="Journey highlights">
          <Link className="inline-flex min-h-11 items-center rounded-lg text-sm font-semibold hover:text-muted" href="/journey">Explore the journey <span aria-hidden="true" className="ml-2">→</span></Link>
        </SectionHeading>
        <EmptyCollection collection="journey notes" description="Milestones and experiences will be added with the context and lessons behind them." href="/journey" />
      </section>

      <section aria-labelledby="life-title" className="py-16 sm:py-20">
        <SectionHeading eyebrow="Beyond work" id="life-title" title="Life & interests">
          <Link className="inline-flex min-h-11 items-center rounded-lg text-sm font-semibold hover:text-muted" href="/life">Explore life & interests <span aria-hidden="true" className="ml-2">→</span></Link>
        </SectionHeading>
        <EmptyCollection collection="life stories" description="This space is reserved for selected interests and experiences, shared when there is something meaningful to add." href="/life" />
      </section>

      <section aria-labelledby="contact-title" className="editorial-wash mb-16 mt-6 overflow-hidden px-6 py-10 sm:mb-20 sm:px-10 sm:py-14">
        <div className="grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground">Keep the conversation open</p>
            <h2 className="mt-3 font-editorial text-3xl leading-tight sm:text-4xl" id="contact-title">Good questions are better shared.</h2>
            <p className="mt-4 leading-7 text-foreground">If you would like to discuss an idea or explore a possible collaboration, the contact page is the place to start.</p>
          </div>
          <Link className="inline-flex min-h-12 items-center justify-center rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold transition-colors hover:bg-background" href="/contact">Get in touch <span aria-hidden="true" className="ml-2">→</span></Link>
        </div>
      </section>
    </main>
  );
}
