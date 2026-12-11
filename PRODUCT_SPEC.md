# PRODUCT_SPEC.md
# Product Specification — Duy Anh Personal Brand Website

## 1. Product Overview

The website is a long-term personal brand platform that documents the owner's intellectual, professional, and personal development.

It is not merely an online CV or a conventional portfolio. It is a digital space where visitors can explore the owner's thinking, learning journey, experiments, projects, research, perspectives, achievements, and interests.

The website should evolve alongside the owner's development over the next 3–5 years and beyond.

**Primary domain:** https://tranngocduyanh.id.vn

## 2. Core Purpose

The website has three primary purposes:

1. **Document the journey:** Preserve the process of learning, experimenting, developing skills, facing challenges, and gaining experience.
2. **Showcase capabilities:** Present professional skills, projects, research, achievements, and practical experiments.
3. **Express personal perspectives:** Share thoughts and viewpoints about data, business, technology, creativity, and life.

## 3. Personal Positioning

The website should communicate two complementary dimensions:

- A person who can connect data, business, technology, and creative thinking.
- A person with an independent worldview and depth in both professional and personal life.

The website should communicate curiosity, intellectual exploration, analytical thinking, and continuous growth without restricting the owner's identity to a single job title or professional field.

## 4. Target Audiences

Priority order:

1. **Future Self:** The owner in the future, using the website as a record of personal and professional development.
2. **HR / Recruiters:** Employers and recruiters who want to understand the owner's capabilities, experiences, projects, and way of thinking.
3. **Potential Collaborators:** People who may share ideas, work on projects, conduct research, or collaborate in the future.
4. **People with Similar Interests:** People interested in similar topics, ideas, and learning experiences.

The website should be meaningful to all four groups without becoming exclusively recruitment-oriented.

## 5. Content Pillars

The website has three primary content pillars.

### 5.1 Technology & AI

Technology, artificial intelligence, AI agents, automation, technical experiments, and reflections on applying technology to real-world problems.

### 5.2 Data & Analytics

Data analysis, analytical thinking, statistics, business analysis, data projects, and the process of turning data into useful insights.

### 5.3 Personal Development

Learning journeys, personal reflections, achievements, challenges, failures, lessons learned, and changes in perspectives over time.

Business, research, and life-related topics can appear across these pillars as projects, articles, research work, personal stories, and experiences. They do not necessarily need independent top-level content collections.

## 6. Public Content

The website may publicly present:

- Personal achievements and milestones.
- Personal opinions and viewpoints.
- Selected personal photographs.
- Failures, challenges, and lessons learned.
- Projects, experiments, and research.
- Learning experiences.
- Reflections on professional and personal development.

Personal stories should be presented with context and reflection. The objective is to communicate learning and growth rather than disclose private information indiscriminately.

## 7. Product Principles

- **Identity First:** Present the person behind the work, not merely a list of skills.
- **Depth over Quantity:** Prioritize meaningful content over superficial volume.
- **Process over Showcase:** Show how ideas develop, how problems are approached, and what is learned.
- **Personal yet Professional:** Balance professional credibility with individual personality.
- **Evolving Identity:** Allow the website's structure and content to grow as the owner's interests and career evolve.

## 8. Language and Localization

V1 uses English as its only website language.

Requirements:

- All navigation labels and interface elements use English.
- All public content uses English.
- Page metadata and SEO descriptions use English.
- No language switcher is required.
- No Vietnamese content routes or translation workflow are required in V1.

The architecture should remain maintainable if another language is introduced in the future, but multilingual support is outside the current scope.

## 9. V1 Product Scope

### Included in V1

- English-only website.
- Homepage introducing the owner's identity and current interests.
- About page.
- Projects listing and project detail pages.
- Project categories and status labels.
- Thoughts and article pages.
- Research projects within the Projects collection; no standalone Research navigation page.
- Personal Journey and achievements.
- Life and Interests content.
- Resume page with a downloadable CV.
- Contact page with email and social links; no contact form.
- Responsive layouts for desktop, tablet, and mobile.
- Light and dark themes, with Light Mode as default.
- SEO and social sharing metadata.
- Markdown / MDX-based content management.
- Analytics and measurement.
- Custom domain deployment.

### Not Required in V1

- Full content management system or admin dashboard.
- User accounts and authentication.
- Database-driven content management.
- Public comment system.
- Complex social networking features.
- AI chatbot.
- Advanced personalized recommendations.
- Contact form.

These features may be reconsidered when a clear need exists.

## 10. Content Management

Content is managed through Markdown / MDX files stored in the GitHub repository.

The owner can create or edit content files and deploy updates through the approved development workflow.

Content structure must remain separate from presentation components so that the website can be redesigned without rewriting all existing content.

The repository is public. Private drafts and sensitive information must remain outside the repository, regardless of whether their `published` metadata is set to `false`.

## 11. Technical Direction

The proposed V1 stack consists of:

- Next.js App Router.
- TypeScript.
- Tailwind CSS.
- Motion.
- MDX.
- Zod.
- Lucide React.
- GitHub for source control.
- Hoplite for AI-assisted development.
- Vercel for deployment.

A database, authentication system, and separate backend are not required in V1.

## 12. Long-term Success Criteria

The website should:

- Represent the owner's identity beyond a specific job title.
- Preserve meaningful records of personal and professional development.
- Make it easy for visitors to discover projects, research, ideas, and experiences.
- Help visitors understand the owner's current capabilities.
- Support future changes in interests, expertise, and career direction.
- Remain maintainable for 3–5 years or longer.
- Provide a foundation for meaningful professional and personal connections.
