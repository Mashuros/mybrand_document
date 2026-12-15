import Link from "next/link";
import Image from "next/image";
import { EmptyCollection } from "@/components/content/empty-collection";
import { SectionHeading } from "@/components/content/section-heading";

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
    <main id="main-content" tabIndex={-1} className="main-content-target mx-auto max-w-site px-page">
      <section aria-labelledby="home-title" className="home-introduction">
        <div className="home-introduction-copy">
          <p className="home-introduction-kicker">Notes & perspectives</p>
          <h1 className="home-introduction-title" id="home-title">
            Curious mind. Analytical thinking.
          </h1>
          <div className="home-introduction-body">
            <p>Exploring the connections between Data, Business, and Technology.</p>
            <p>I am interested in understanding how things work, questioning assumptions, and turning ideas into meaningful work.</p>
          </div>
          <nav aria-label="Introduction" className="home-introduction-links">
            <Link href="/about">More about me <span aria-hidden="true">↗</span></Link>
            <Link href="/projects">Explore projects <span aria-hidden="true">↗</span></Link>
          </nav>
        </div>
        <figure className="home-portrait">
          <span aria-hidden="true" className="home-portrait-atmosphere" />
          <span aria-hidden="true" className="home-portrait-backdrop" />
          <svg aria-hidden="true" className="home-portrait-orbit" fill="none" viewBox="0 0 298 280">
            <path d="M9 201C0 181 7 158 22 145c8-7 16-11 25-15" />
            <path d="M255 32c23 3 38 18 38 35 0 21-14 36-19 54-5 18 7 30 10 48 3 17-4 29-12 35" />
          </svg>
          <svg aria-hidden="true" className="home-portrait-star" viewBox="0 0 16 16">
            <path d="M8 0 9.8 6.2 16 8 9.8 9.8 8 16 6.2 9.8 0 8l6.2-1.8L8 0Z" />
          </svg>
          <div className="home-portrait-subject-window">
            <Image
              alt="Portrait of Duy Anh wearing glasses and a white shirt"
              className="home-portrait-subject"
              fill
              priority
              sizes="(max-width: 767px) 72vw, (max-width: 1023px) 58vw, 20rem"
              src="/images/duy-anh-portrait-cutout.webp"
            />
          </div>
        </figure>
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

      <section aria-labelledby="exploring-title" className="home-explorations py-16 sm:py-20">
        <SectionHeading eyebrow="Questions, not credentials" id="exploring-title" title="Areas of exploration">
          <p className="max-w-sm text-sm leading-6 text-muted">An ongoing interest in understanding change and the opportunities it may create.</p>
        </SectionHeading>
        <div className="home-exploration-list">
          {explorations.map((item) => (
            <article className="home-exploration-item" key={item.number}>
              <span aria-hidden="true" className="home-exploration-mark" />
              <div className="home-exploration-copy">
                <h3 className="home-exploration-title">{item.title}</h3>
                <p className="home-exploration-description">{item.description}</p>
                <p className="home-exploration-tags">{item.tags.join(" / ")}</p>
              </div>
            </article>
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
