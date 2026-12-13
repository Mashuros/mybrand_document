import type { Metadata } from "next";
import resumePdf from "@/lib/content/resume-pdf.json";
import { Card } from "@/components/ui/card";
import { resumeProfile } from "@/lib/content/resume-profile";
import { createPageMetadata } from "@/lib/seo/metadata";
import { TrackedLink } from "@/components/analytics/tracked-link";

export const metadata: Metadata = createPageMetadata({
  title: "Resume | Duy Anh",
  description: "Resume and professional summary.",
  pathname: "/resume",
});

export default function ResumePage() {
  const hasProfile = Boolean(
    resumeProfile.overview ||
    resumeProfile.education.length ||
    resumeProfile.experience.length ||
    resumeProfile.skills.length ||
    resumeProfile.achievements.length,
  );

  return (
    <main className="mx-auto min-h-[60vh] max-w-site px-page py-16 sm:py-24">
      <header className="max-w-reading">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Professional profile</p>
        <h1 className="mt-4 font-editorial text-5xl leading-tight sm:text-6xl">Resume</h1>
        <p className="mt-5 text-lg leading-8 text-muted">A concise overview of education, experience, skills, and selected achievements when approved details are ready to share.</p>
      </header>
      <div className="mt-12 max-w-4xl space-y-5 border-t border-border pt-8" data-clarity-mask="true">
        <Card>
          <h2 className="font-editorial text-2xl">Professional overview</h2>
          {resumeProfile.overview ? (
            <p className="mt-3 leading-7 text-muted">{resumeProfile.overview}</p>
          ) : (
            <p className="mt-3 text-sm leading-6 text-muted">No professional overview has been approved for publication yet.</p>
          )}
        </Card>

        <ResumeSection title="Education" items={resumeProfile.education} />
        <ResumeSection title="Relevant experience" items={resumeProfile.experience} />
        {resumeProfile.skills.length ? (
          <Card>
            <h2 className="font-editorial text-2xl">Skills</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {resumeProfile.skills.map((skill) => <li className="rounded-full border border-border bg-accent-soft px-3 py-1.5 text-sm" key={skill}>{skill}</li>)}
            </ul>
          </Card>
        ) : (
          <ResumeEmptySection title="Skills" />
        )}
        <ResumeSection title="Selected achievements" items={resumeProfile.achievements} />

        {!hasProfile ? <p className="text-sm text-muted">Resume information will be added as approved details are ready to share.</p> : null}
        {resumePdf.available ? (
          <TrackedLink className="inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-on-accent transition-[filter,transform] hover:-translate-y-0.5 hover:brightness-95" download events={[{ name: "cv_download" }]} href={resumePdf.href}>
            Download CV <span aria-hidden="true" className="ml-2">↓</span>
          </TrackedLink>
        ) : null}
      </div>
    </main>
  );
}

function ResumeSection({ title, items }: { title: string; items: typeof resumeProfile.education }) {
  if (items.length === 0) return <ResumeEmptySection title={title} />;

  return (
    <Card>
      <h2 className="font-editorial text-2xl">{title}</h2>
      <ul className="mt-4 space-y-5">
        {items.map((item, index) => (
          <li className={index > 0 ? "border-t border-border pt-4" : ""} key={item.title + "-" + index}>
            <h3 className="font-semibold">{item.title}</h3>
            {item.organization ? <p className="mt-1 text-sm text-muted">{item.organization}</p> : null}
            {item.date ? <p className="mt-1 text-xs text-muted">{item.date}</p> : null}
            {item.description ? <p className="mt-2 leading-7 text-muted">{item.description}</p> : null}
          </li>
        ))}
      </ul>
    </Card>
  );
}

function ResumeEmptySection({ title }: { title: string }) {
  return (
    <Card>
      <h2 className="font-editorial text-2xl">{title}</h2>
      <p className="mt-3 text-sm leading-6 text-muted">No {title.toLowerCase()} details have been approved for publication yet.</p>
    </Card>
  );
}
