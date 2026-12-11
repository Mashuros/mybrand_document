# DEVELOPMENT_ROADMAP.md
# Development Roadmap — Duy Anh Personal Website

## 1. Project Objective

Build a long-term personal brand website at:

https://tranngocduyanh.id.vn

The website will present the owner's identity, capabilities, projects, thoughts, research, personal journey, and interests.

The development process will use GitHub for source control, Hoplite for AI-assisted implementation, and Vercel for preview and production deployment.

## 2. Development Principles

### 2.1 Incremental Development

Build the website in small, reviewable stages. Do not implement all pages, interactions, and integrations in a single task.

### 2.2 Documentation First

Before implementing a feature, read the relevant specification files. If implementation reveals a conflict in the documentation, report it and request a decision before making a major architectural change.

### 2.3 Human Review

Every major stage must be reviewed before proceeding. Hoplite should work through branches and pull requests. The owner reviews the implementation and preview deployment before merging.

### 2.4 Quality over Speed

Prioritize correct structure, maintainable code, visual consistency, responsive behavior, accessibility, reliable content management, and verified production builds.

## 3. Phase Overview

| Phase | Name | Main Outcome |
|---|---|---|
| 0 | Project Initialization | Repository and documentation ready |
| 1 | Technical Foundation | Working Next.js application |
| 2 | Design System | Reusable visual and UI foundation |
| 3 | Homepage and Brand Experience | Homepage and introduction |
| 4 | Content Architecture | Content engine and core content pages |
| 5 | Personal and Professional Pages | Journey, Life, Resume, Contact |
| 6 | SEO and Analytics | Discoverability and measurement |
| 7 | Quality Assurance | Verified production candidate |
| 8 | Deployment and Launch | Website available on custom domain |
| 9 | Post-launch Evolution | Continuous improvement |

## 4. Phase 0 — Project Initialization

### Objective

Create the repository, establish project documentation, and prepare the AI-assisted development workflow.

### Tasks

1. Create a new public GitHub repository named `duy-anh-personal-website` (proposed name).
2. Add the specification documents:
   - `PRODUCT_SPEC.md`
   - `BRAND_IDENTITY.md`
   - `DESIGN_SYSTEM.md`
   - `UX_SPECIFICATION.md`
   - `CONTENT_SCHEMA.md`
   - `TECHNICAL_SPEC.md`
   - `DEVELOPMENT_ROADMAP.md`
   - `AGENTS.md`
3. Add `README.md` and `HOPLITE_INITIAL_PROMPT.md`.
4. Establish `main` as the production branch.
5. Connect the repository to Hoplite.
6. Review public repository privacy and licensing considerations.

### Deliverables

- Public GitHub repository.
- Complete project documentation.
- Initial README and Hoplite prompt.
- Working Hoplite repository connection.

### Acceptance Criteria

- All required documentation is present.
- Hoplite can access the intended repository.
- The repository contains no secrets or private personal information.
- The project direction is understood before code implementation begins.

### Approval Gate

The owner approves the repository structure and development setup.

## 5. Phase 1 — Technical Foundation

### Objective

Initialize the application and establish a reliable technical baseline.

### Tasks

1. Initialize Next.js with App Router.
2. Configure TypeScript.
3. Configure Tailwind CSS.
4. Install and configure Motion.
5. Install and configure MDX support.
6. Set up Zod schemas.
7. Configure Lucide icons.
8. Establish the source directory structure.
9. Configure global styles and font loading.
10. Set up linting and formatting.
11. Create content validation scripts.
12. Configure automated checks where useful.

### Deliverables

- Running Next.js application.
- Initial repository architecture.
- Shared configuration.
- Content validation foundation.
- Basic verification workflow.

### Acceptance Criteria

- Development server starts successfully.
- TypeScript checks pass.
- Linting passes.
- Production build succeeds.
- Content validation runs successfully.
- No unnecessary dependencies are introduced.

### Approval Gate

The owner reviews the foundation before visual implementation.

## 6. Phase 2 — Design System

### Objective

Implement the visual foundation defined in `DESIGN_SYSTEM.md`.

### Tasks

1. Define light and dark color tokens.
2. Implement typography hierarchy.
3. Load approved fonts.
4. Establish spacing and responsive grid rules.
5. Build shared UI components.
6. Build navigation and footer.
7. Implement theme switching.
8. Establish button, card, tag, and image styles.
9. Implement accessible focus and hover states.
10. Test reduced-motion behavior.

### Deliverables

- Design tokens.
- Global visual system.
- Reusable UI components.
- Header and footer.
- Light and dark theme support.

### Acceptance Criteria

- Components follow the approved design system.
- Light and dark themes are visually consistent.
- Typography is readable across screen sizes.
- Interactive elements have visible focus states.
- The visual system does not rely on excessive decorative effects.

### Approval Gate

The owner approves the visual system before building complete page layouts.

## 7. Phase 3 — Homepage and Brand Experience

### Objective

Create the primary visitor experience and communicate the personal brand clearly.

### Tasks

1. Build the homepage structure.
2. Implement the hero section.
3. Add the personal introduction.
4. Add current interests or areas of exploration.
5. Add selected projects.
6. Add recent thoughts.
7. Add Journey highlights.
8. Add Life preview.
9. Add contact and collaboration links.
10. Integrate abstract and artistic visual elements.

### Deliverables

- Completed homepage.
- Responsive homepage layouts.
- Initial visual identity.
- Functional navigation to major pages.

### Acceptance Criteria

- Visitors can understand who Duy Anh is.
- The page reflects the approved personal brand.
- The page introduces actual capabilities without exaggerated claims.
- Featured content links work.
- The homepage performs well on mobile and desktop.
- All personal information and images are approved.

### Approval Gate

The owner approves the homepage's content hierarchy, visual direction, and overall experience.

## 8. Phase 4 — Content Architecture and Core Pages

### Objective

Implement the Markdown/MDX content system and the main content browsing experience.

### Tasks

1. Implement content reading utilities.
2. Implement metadata schemas with Zod.
3. Implement content validation.
4. Implement publication filtering.
5. Implement project listings and detail pages.
6. Implement multi-category project classification.
7. Implement project status labels.
8. Implement Thoughts listings and detail pages.
9. Support Journal, Article, and Learning Note formats.
10. Implement related project references.
11. Implement content tags and basic category filtering.
12. Implement related-content navigation.

### Deliverables

- Content engine.
- Project pages.
- Thoughts pages.
- Project category and status behavior.
- Related-content support.

### Acceptance Criteria

- Content is read from Markdown/MDX files.
- Page components do not hardcode individual content entries.
- Metadata validation catches invalid content.
- Unpublished entries do not appear publicly.
- Project categories reflect meaningful work.
- Related project links resolve correctly.
- Content can be added without changing page templates.

### Approval Gate

The owner tests the process of adding and editing a project and a thought entry.

## 9. Phase 5 — Personal and Professional Pages

### Objective

Complete the remaining sections of the personal brand website.

### Tasks

1. Build the About page.
2. Build the Journey page and timeline.
3. Support achievement and milestone entries.
4. Build the Life page and visual gallery.
5. Build individual Life entries where necessary.
6. Build the Resume page.
7. Add the CV PDF download.
8. Build the Contact page.
9. Add approved professional and social links.
10. Review personal information and photographs.

### Deliverables

- About page.
- Journey page.
- Life page.
- Resume page.
- Contact page.
- Working downloadable CV.

### Acceptance Criteria

- All pages follow the approved visual and UX system.
- Journey communicates meaningful context rather than a date-only list.
- Life content remains personal without appearing unstructured.
- The CV is accessible and downloadable.
- Contact links work.
- No unapproved private information is exposed.

### Approval Gate

The owner reviews all content and personal information before release.

## 10. Phase 6 — SEO and Analytics

### Objective

Implement discoverability and the agreed measurement system.

### Tasks

1. Configure page metadata.
2. Configure canonical URLs.
3. Generate the sitemap.
4. Configure robots behavior.
5. Add Open Graph metadata.
6. Configure structured data where appropriate.
7. Integrate Google Search Console.
8. Integrate Google Analytics 4.
9. Configure selected custom events.
10. Integrate Microsoft Clarity.
11. Configure privacy controls and masking.
12. Verify analytics events.

### Deliverables

- SEO configuration.
- Sitemap.
- Search Console connection.
- GA4 setup.
- Clarity setup.
- Verified analytics events.

### Acceptance Criteria

- Public pages have appropriate metadata.
- Unpublished content is excluded from the sitemap.
- Analytics events match their intended definitions.
- No sensitive information is sent as event parameters.
- Clarity privacy settings are reviewed.
- Tracking and consent behavior is reviewed for the target audience.

### Approval Gate

The owner approves analytics activation and privacy settings.

## 11. Phase 7 — Quality Assurance

### Objective

Verify that all website functionality works reliably before production launch.

### Tasks

1. Run TypeScript checks.
2. Run linting.
3. Run content validation.
4. Run the production build.
5. Check internal links.
6. Review responsive layouts.
7. Test light and dark themes.
8. Test keyboard navigation.
9. Check accessibility.
10. Review images and media.
11. Test CV downloads and external links.
12. Verify analytics events.
13. Review SEO metadata.
14. Run Lighthouse audits.
15. Review the Vercel Preview Deployment.

### Deliverables

- QA report.
- List of resolved issues.
- Verified production candidate.

### Acceptance Criteria

- No critical functional bugs.
- No production build errors.
- No TypeScript errors.
- No critical broken internal links.
- Lighthouse targets are checked and reported.
- Core pages work on desktop, tablet, and mobile.
- The owner approves the preview.

### Approval Gate

The owner approves the production release.

## 12. Phase 8 — Deployment and Launch

### Objective

Publish the website at the confirmed custom domain.

### Tasks

1. Confirm GitHub-to-Vercel integration.
2. Configure production environment variables.
3. Confirm `main` as the production branch.
4. Add `tranngocduyanh.id.vn` to the Vercel project.
5. Apply DNS records supplied by Vercel.
6. Verify DNS propagation.
7. Confirm HTTPS.
8. Configure canonical domain behavior.
9. Verify production metadata and sitemap.
10. Submit the website to Google Search Console.
11. Test the live website.
12. Save deployment and rollback information.

### Deliverables

- Production website.
- Active custom domain.
- HTTPS.
- Verified search indexing configuration.
- Deployment documentation.

### Acceptance Criteria

- `https://tranngocduyanh.id.vn` loads successfully.
- Major pages work in production.
- Images and CV downloads work.
- HTTPS is active.
- Canonical URLs use the confirmed domain.
- No critical deployment errors remain.

### Approval Gate

The owner confirms the website is ready for public use.

## 13. Phase 9 — Post-launch Evolution

### Objective

Maintain and improve the website as the owner's capabilities and interests evolve.

### Ongoing Tasks

- Add new projects.
- Publish thoughts and learning notes.
- Update Journey milestones.
- Curate personal and lifestyle content.
- Update the CV when necessary.
- Review website analytics.
- Improve content navigation.
- Monitor performance and search indexing.
- Update dependencies when justified.
- Maintain security and privacy.

### Review Cycle

A periodic review should assess:

1. Whether the website still reflects the owner's current identity.
2. Whether current capabilities are represented accurately.
3. Which content attracts relevant visitors.
4. Whether navigation remains clear.
5. Whether technical maintenance is required.

## 14. Development Task Management

Every Hoplite task should include:

- Objective.
- Relevant documentation.
- Scope.
- Files or areas likely to be affected.
- Acceptance criteria.
- Validation commands.
- Expected output.

A task is complete only when the requested implementation is present, relevant checks have been executed, results are reported honestly, limitations are documented, and a pull request is available for review when repository changes are required.

## 15. Scope Control

Do not add major features simply because they are technically possible. Features outside the agreed V1 scope require a clear reason and owner approval.

The website should evolve through deliberate improvements, not uncontrolled feature expansion.
