# TECHNICAL_SPEC.md
# Technical Specification — Duy Anh Personal Website

## 1. Project Overview

This document defines the technical architecture, development stack, repository structure, content processing, analytics, and deployment workflow.

The V1 website is an English-only, content-driven personal brand website built with Next.js and MDX.

Core priorities:

- Maintainability over unnecessary complexity.
- Clear separation between content and UI.
- Reliable AI-assisted development.
- Performance, accessibility, and SEO.
- Human review before production changes.
- Long-term extensibility.

**Production domain:** `https://tranngocduyanh.id.vn`

## 2. Technology Stack

| Technology | Role | Requirement |
|---|---|---|
| Next.js App Router | Web framework and routing | Required |
| TypeScript | Type-safe application development | Required |
| Tailwind CSS | Styling system | Required |
| Motion | Animation and transitions | Required |
| MDX | Content authoring | Required |
| Zod | Content and metadata validation | Required |
| Lucide React | Icons | Preferred |

Use compatible, stable versions when initializing the repository. Avoid unnecessary dependency upgrades.

Use a supported Node.js LTS version and npm as the initial package manager. Commit the package lockfile.

## 3. Application Architecture

### 3.1 Rendering Strategy

- Use Next.js App Router.
- Prefer React Server Components by default.
- Prefer static generation for content pages where appropriate.
- Use Client Components only for interactions that need browser-side state, such as theme switching, mobile navigation, galleries, and selected animations.
- Avoid making entire pages Client Components without a clear reason.

### 3.2 Proposed Repository Structure

```text
personal-brand-website/
├── .github/
│   └── workflows/
├── .hoplite/
│   └── settings.json
├── content/
│   ├── projects/
│   ├── thoughts/
│   ├── journey/
│   └── life/
├── public/
│   ├── images/
│   │   ├── profile/
│   │   ├── abstract/
│   │   ├── projects/
│   │   ├── thoughts/
│   │   ├── journey/
│   │   └── life/
│   ├── icons/
│   └── documents/
│       └── resume/
├── src/
│   ├── app/
│   │   ├── about/
│   │   ├── projects/[slug]/
│   │   ├── thoughts/[slug]/
│   │   ├── journey/
│   │   ├── life/[slug]/
│   │   ├── resume/
│   │   ├── contact/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── not-found.tsx
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── layout/
│   │   ├── navigation/
│   │   ├── home/
│   │   ├── projects/
│   │   ├── thoughts/
│   │   ├── journey/
│   │   ├── life/
│   │   ├── ui/
│   │   └── media/
│   ├── lib/
│   │   ├── content/
│   │   ├── analytics/
│   │   ├── seo/
│   │   └── utils/
│   ├── schemas/
│   │   └── content/
│   └── types/
├── scripts/
│   └── validate-content.ts
├── PRODUCT_SPEC.md
├── BRAND_IDENTITY.md
├── DESIGN_SYSTEM.md
├── UX_SPECIFICATION.md
├── CONTENT_SCHEMA.md
├── TECHNICAL_SPEC.md
├── DEVELOPMENT_ROADMAP.md
├── AGENTS.md
├── .env.example
├── .gitignore
├── next.config.ts
├── package.json
├── package-lock.json
└── tsconfig.json
```

This is the proposed baseline, not an instruction to create every directory immediately. Architectural changes must be explained before implementation.

## 4. Content Architecture

The GitHub repository is the source of truth for website content.

Content collections:

- `content/projects/`
- `content/thoughts/`
- `content/journey/`
- `content/life/`

Requirements:

- Read Markdown and MDX files from the repository.
- Parse frontmatter metadata.
- Validate metadata with Zod.
- Render content through reusable page templates.
- Generate listing and detail pages.
- Resolve project and related-content references.
- Exclude unpublished content from public website output and sitemap generation.

Use Markdown for ordinary text and MDX when embedded reusable components materially improve the content.

Do not introduce a database or external CMS for V1.

**Public repository warning:** `published: false` prevents a draft from appearing on the deployed website; it does not make the source file private on GitHub. Do not commit sensitive or confidential drafts to this public repository.

## 5. Content Validation

Use Zod schemas to validate:

- Required metadata fields.
- Dates and enum values.
- Unique slugs.
- Project categories and primary category.
- Category highlights.
- Related project references.
- Image paths and URLs.
- Publication visibility.

Run validation before production builds.

Validation errors should identify the affected file and field. Unpublished content must not appear in public listings, related-content sections, or sitemap output.

## 6. Development Workflow

The project uses GitHub, Hoplite, and Vercel together.

### 6.1 GitHub — Source Control

GitHub is the central repository and source of truth.

Repository decisions:

- Create a new repository named `duy-anh-personal-website` (proposed name).
- Repository visibility: **Public**.
- Production branch: `main`.
- Use separate feature branches for development tasks.
- Store source code, documentation, and approved website content.
- Use pull requests for review and merging.
- No open-source license is selected for V1. Public visibility does not by itself grant a general license to reuse the code or content.

Because the repository is public:

- Never commit API keys, credentials, private tokens, or secrets.
- Never commit confidential or sensitive personal information.
- Keep private drafts outside the repository.
- Review photographs and documents before committing them.
- Remember that deleting a file from a later commit does not necessarily remove it from Git history.
- Do not upload private CV information or documents intended only for selected recipients.

### 6.2 Hoplite — AI-Assisted Development

Hoplite is the primary cloud coding-agent environment for delegated development tasks. It is a development tool, not a runtime dependency of the deployed website.

Intended responsibilities:

- Read project documentation.
- Understand repository architecture.
- Implement bounded development tasks.
- Create and edit code.
- Update relevant documentation.
- Run validation, lint, type-check, and build commands.
- Report changed files and verification results.
- Work on a separate branch and open a pull request.

#### Repository Connection

1. Create the GitHub repository.
2. Install the Hoplite GitHub App and grant access to the intended repository.
3. Connect the repository to a Hoplite project.
4. Configure setup and verification commands using the current Hoplite documentation.
5. Verify that a fresh agent environment can install dependencies and build the application.

Connecting through GitHub authentication and granting repository access through the GitHub App are separate operations.

#### Hoplite Configuration

Use `.hoplite/settings.json` only after checking the current Hoplite configuration documentation. Do not invent configuration keys or assume an example matches the current schema.

Required setup and verification steps should cover dependency installation, development startup, content validation, linting, type checking, and production build.

Store required secrets in appropriate project settings, never in repository files.

#### Hoplite Task Rules

- Give the agent one coherent task at a time.
- Include scope, context, and acceptance criteria.
- Require it to read relevant documentation first.
- Require a list of files changed.
- Require actual verification results.
- Require a pull request for review.
- Avoid concurrent tasks that edit overlapping files without coordination.

### 6.3 Vercel — Deployment

Vercel hosts and deploys the Next.js website.

Responsibilities:

- Build the application.
- Host the production website.
- Create preview deployments.
- Connect the custom domain.
- Provide deployment logs and rollback options.

Deployment configuration:

- Connect the GitHub repository to Vercel.
- Set `main` as the production branch.
- Use preview deployments to review changes before release.
- Merge reviewed changes into `main`.
- Verify the production deployment after merging.

### 6.4 End-to-End Development Flow

```text
Define a development task
          |
          v
Read project documentation
          |
          v
Hoplite creates a working branch
          |
          v
Agent implements the task
          |
          v
Run validation and build checks
          |
          v
Open a GitHub Pull Request
          |
          v
Review code and Vercel Preview
          |
          v
Approve and merge into main
          |
          v
Vercel deploys production
```

Human review is required before changes enter the production branch.

## 7. Analytics and Measurement

### 7.1 Objectives

Analytics should help answer:

- Which pages attract attention?
- Which projects visitors explore?
- Which topics generate interest?
- How far visitors read or scroll?
- Whether visitors download the CV.
- Whether visitors click contact and external links.
- Which sources bring visitors to the website?

### 7.2 Proposed Tools

#### Google Analytics 4 (GA4)

Track page views, traffic sources, device and browser categories, engagement, content performance, and meaningful custom events.

Suggested custom events:

| Event | Purpose |
|---|---|
| `view_project` | Visitor opens a project detail page |
| `project_category_filter` | Visitor selects a project category |
| `view_thought` | Visitor opens a thought or article |
| `cv_download` | Visitor downloads the CV |
| `outbound_link_click` | Visitor clicks an external link |
| `contact_link_click` | Visitor clicks a contact link |
| `theme_change` | Visitor changes the website theme |

#### Microsoft Clarity

Use for heatmaps, session recordings, scroll behavior, interaction patterns, and identifying confusing interface elements.

Configure privacy controls and masking before enabling recordings.

#### Google Search Console

Use to monitor search impressions, clicks, queries, search visibility, and indexing issues.

### 7.3 Analytics Privacy

- Disclose analytics services in appropriate privacy information.
- Review applicable privacy and consent requirements for the expected audience.
- Configure consent controls where required.
- Avoid unnecessary personal data collection.
- Never send passwords, email addresses, private messages, or sensitive information as event parameters.
- Mask sensitive fields in session recordings.
- Review third-party analytics settings periodically.

### 7.4 Measurement Principles

Track meaningful interactions rather than every minor UI movement. Analytics should support decisions about content and user experience. Avoid creating events without a clear measurement purpose.

## 8. SEO and Discoverability

Implement:

- Page-specific metadata.
- Descriptive page titles and descriptions.
- Open Graph metadata.
- Social sharing images.
- Canonical URLs.
- XML sitemap.
- Robots configuration.
- Semantic heading structure.
- Meaningful image alternative text.
- Structured data where relevant and accurate.

Do not generate false credentials, reviews, ratings, or organization information in structured data.

Connect the final domain to Google Search Console after launch.

## 9. Performance Requirements

Priorities:

- Optimize images and abstract artwork.
- Avoid unnecessary JavaScript.
- Prefer Server Components.
- Lazy-load non-critical images.
- Load fonts efficiently.
- Avoid excessive animations.
- Prevent layout shifts.
- Monitor performance after launch.

### Quality Targets

| Metric | Target |
|---|---:|
| Lighthouse Performance | 90+ |
| Lighthouse Accessibility | 95+ |
| Lighthouse SEO | 95+ |
| TypeScript errors | 0 |
| Production build errors | 0 |
| Critical broken links | 0 |

These are targets to verify, not guaranteed results.

## 10. Security and Configuration

- Never commit API keys, passwords, private tokens, or credentials.
- Keep `.env` files out of version control.
- Provide `.env.example` with variable names and placeholder values only.
- Store secrets in appropriate service settings.
- Give Hoplite only the GitHub access it needs.
- Review dependencies before adding them.
- Avoid unnecessary external scripts.
- Do not store private personal information in public content files.
- Use HTTPS for the production website.

The V1 website does not require a database, authentication, or a separate backend.

## 11. Domain and Deployment

### 11.1 Primary Domain

The confirmed custom domain is:

`tranngocduyanh.id.vn`

Expected production URL:

`https://tranngocduyanh.id.vn`

Use this domain for canonical URL configuration, SEO metadata, Open Graph URLs, sitemap generation, Search Console verification, and production deployment.

Do not invent DNS records. Retrieve the required records from the hosting platform and apply them through the domain's DNS provider.

The use of a `www` subdomain is optional and remains unconfirmed. Do not introduce it without approval.

### 11.2 Domain Setup

1. Add `tranngocduyanh.id.vn` to the Vercel project.
2. Configure the DNS records displayed by Vercel.
3. Verify domain ownership and DNS propagation.
4. Confirm HTTPS is active.
5. Set the preferred canonical hostname.
6. Test redirects and metadata.
7. Verify sitemap and Search Console setup.

## 12. Testing and Quality Assurance

Required checks:

- TypeScript type checking.
- Linting.
- Content schema validation.
- Production build.
- Internal link validation where practical.
- Responsive layout review.
- Light and dark theme review.
- Accessibility checks.
- Analytics event verification.
- SEO metadata verification.

Manual review must cover homepage and navigation; project listings and detail pages; thoughts and related project links; Journey and Life pages; CV availability; contact links; mobile navigation; images; and preview and production deployments.

## 13. V1 Constraints

Do not introduce the following without an approved requirement:

- Database.
- User authentication.
- Admin dashboard.
- Full CMS.
- Public comments.
- Complex backend services.
- Payment systems.
- AI chatbot.
- Unnecessary state-management frameworks.
- Unnecessary external APIs.

## 14. Open Technical Decisions

The following details can be resolved during implementation:

- Final GA4 property and measurement configuration.
- Microsoft Clarity project configuration.
- Exact MDX processing library.
- Final Hoplite setup configuration.
- Vercel environment settings.
- DNS provider and any optional `www` redirect.

These decisions must not change the agreed product direction without approval.
