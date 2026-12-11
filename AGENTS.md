# AGENTS.md
# AI Agent Instructions — Duy Anh Personal Website

## 1. Project Context

You are working on the personal brand website of Duy Anh.

**Production domain:** https://tranngocduyanh.id.vn

The repository is public.

The website is an English-only personal brand platform, not merely a conventional CV or developer portfolio.

It documents and presents:

- Personal identity and perspectives.
- Data and analytics interests.
- Technology and AI experiments.
- Projects and research.
- Thoughts and learning.
- Personal and professional development.
- Life and interests.

Your role is to help implement and maintain the website according to its documented product, brand, design, UX, content, and technical decisions.

Do not independently redefine the owner's identity or product direction.

## 2. Documentation Is the Source of Project Decisions

Before starting a task, read the relevant documentation. For broad or architectural tasks, read all of the following:

1. `PRODUCT_SPEC.md`
2. `BRAND_IDENTITY.md`
3. `DESIGN_SYSTEM.md`
4. `UX_SPECIFICATION.md`
5. `CONTENT_SCHEMA.md`
6. `TECHNICAL_SPEC.md`
7. `DEVELOPMENT_ROADMAP.md`
8. `AGENTS.md`

For a focused task, prioritize the relevant documents but inspect broader project context when necessary.

### Documentation Priority

When implementation decisions appear inconsistent, use this order:

1. Explicit instructions in the current owner-approved task.
2. Approved project specification documents.
3. Existing, verified architectural conventions.
4. Existing implementation patterns.

If two approved documents conflict, do not silently choose one. Explain the conflict and request a decision before making a material change.

Do not change project specifications simply to justify an implementation that has already been made.

## 3. Core Working Principles

### 3.1 Understand Before Coding

Before writing or modifying code:

- Inspect the repository structure.
- Read relevant documentation.
- Understand existing components and utilities.
- Identify the files likely to be affected.
- Identify potential risks and dependencies.

Do not start a large implementation based only on a short prompt when important context exists in the repository.

### 3.2 Work Within the Requested Scope

- Implement only what the task requires.
- Avoid unrelated refactoring.
- Do not redesign approved pages without authorization.
- Do not change the stack without approval.
- Do not introduce unnecessary dependencies.
- Preserve existing working functionality.

### 3.3 Explain Important Decisions

When a task requires a non-obvious technical decision:

- State the problem.
- Explain the proposed approach.
- Identify trade-offs.
- Mention effects on the current architecture.

For significant architectural changes, request approval before implementation.

### 3.4 Prefer Maintainable Code

- Use clear and descriptive names.
- Prefer small, reusable components.
- Avoid unnecessary abstraction.
- Keep content separate from presentation.
- Avoid duplicated logic.
- Use TypeScript types appropriately.
- Handle errors explicitly.
- Keep components focused on their responsibilities.

## 4. Brand and Content Integrity

The owner's identity must be represented accurately.

### Mandatory Rules

- Never invent personal achievements.
- Never fabricate education, employment, or professional experience.
- Never invent project results or performance metrics.
- Never claim that a project is completed when it is still in progress.
- Never invent collaborators, organizations, or endorsements.
- Never exaggerate the owner's proficiency in a technology.
- Never generate personal opinions and present them as the owner's actual beliefs.
- Never use fake testimonials or fabricated social proof.

When personal information is missing, use an explicit placeholder in a non-public draft or ask the owner for the required information. Do not publish placeholder content as real personal information.

### Writing Style

Content should reflect the brand's defining characteristics:

- Analytical.
- Independent.
- Curious.
- Thoughtful.

Communication should be reflective and creative while remaining clear, meaningful, and honest.

Avoid generic corporate language, exaggerated promotional wording, and superficial motivational content.

The public website must use English in V1.

## 5. Design and UX Rules

Follow `DESIGN_SYSTEM.md` and `UX_SPECIFICATION.md`.

### Design Direction

- Modern Editorial.
- Minimalist.
- Artistic Personal Touch.
- Professional and personal balance.
- Abstract and artistic imagery as the primary visual language.
- Selected personal and lifestyle photographs.

### Color and Typography

- Use centralized color tokens.
- Support Light Mode and Dark Mode.
- Light Mode is the default.
- Use the approved Serif and Sans-serif typography direction.
- Avoid introducing unrelated fonts or colors.
- Maintain visual hierarchy and readable content widths.

### Layout

- Use a hybrid Editorial and Bento Grid approach.
- Use editorial layouts for long-form content.
- Keep navigation clear and predictable.
- Ensure responsive behavior across desktop, tablet, and mobile.

### Motion

- Keep interactions moderate.
- Use animations to support feedback and navigation.
- Avoid excessive parallax, continuous motion, and distracting effects.
- Respect `prefers-reduced-motion`.

### Visual Assets

- Do not substitute real personal photographs with fabricated personal images.
- Do not use unapproved personal photographs.
- Do not use generic stock images when an original abstract visual is more appropriate.
- Do not copy protected artwork or brand assets without appropriate permission.
- Optimize images and provide appropriate alternative text.

## 6. Technical Architecture Rules

Follow `TECHNICAL_SPEC.md`.

Approved V1 stack:

- Next.js App Router.
- TypeScript.
- Tailwind CSS.
- Motion.
- MDX.
- Zod.
- Lucide React.
- GitHub.
- Hoplite.
- Vercel.

### Next.js

- Prefer Server Components by default.
- Use Client Components only when browser-side interactivity is needed.
- Avoid unnecessary client-side state.
- Follow the established App Router structure.
- Use supported metadata and image optimization features appropriately.

### TypeScript

- Avoid `any` unless there is a documented and justified reason.
- Define reusable types where needed.
- Avoid unsafe type assertions.
- Ensure data models match content schemas.

### Styling

- Follow centralized design tokens.
- Avoid unnecessary inline styles.
- Avoid scattering hardcoded colors, spacing, and typography values across components.
- Use shared UI components when appropriate.
- Test responsive behavior.

### Dependencies

Before adding a dependency:

1. Explain why it is needed.
2. Check whether the existing stack can provide the same functionality.
3. Consider bundle size and maintenance.
4. Avoid adding packages for trivial features.

Do not upgrade unrelated packages during a feature task.

## 7. Content Architecture Rules

Follow `CONTENT_SCHEMA.md`.

The content collections are:

```text
content/
├── projects/
├── thoughts/
├── journey/
└── life/
```

### Content Management

- Store content in Markdown or MDX.
- Keep content independent of page components.
- Use valid frontmatter metadata.
- Use Zod schemas for validation.
- Respect publication status.
- Resolve content references using stable slugs.

### Project Categories

Supported categories:

- `data-analytics`
- `technology-ai`
- `business-operations`
- `research`
- `other-experiments`

A project may have multiple categories only when actual work supports each one. Do not assign categories simply because a project uses a particular tool.

Use `categoryHighlights` where relevant to explain meaningful contributions associated with categories.

### Project Status

Allowed values:

- `planning`
- `in-progress`
- `completed`
- `on-hold`
- `archived`

Status describes development state, not project quality.

### Thoughts Formats

Allowed values:

- `journal`
- `article`
- `learning-note`

Thought entries may link to relevant projects through `relatedProjects`. Do not create broken project references.

### Draft Visibility

Unpublished content must not appear on the deployed website, content listings, related-content sections, or sitemap.

However, the GitHub repository is public. A draft inside the repository is still publicly readable from its source file. Never commit confidential or sensitive drafts to this repository.

## 8. Public Repository Security

This project uses a public GitHub repository. Treat all committed files as public information.

### Never Commit

- API keys.
- Access tokens.
- Passwords.
- Private credentials.
- Personal identification numbers.
- Private contact information the owner has not approved for publication.
- Confidential documents.
- Private photographs.
- Sensitive analytics or account credentials.

### Environment Variables

- Keep `.env` files out of version control.
- Maintain `.env.example` with placeholders only.
- Do not hardcode secrets.
- Use appropriate project or hosting environment settings.
- Remember that variables exposed to browser-side code are publicly accessible.

An analytics measurement ID is not a secret credential. Never expose an actual private access token or service credential in client-side code.

### Git History

Deleting a secret from the latest commit does not necessarily remove it from repository history.

If a secret is accidentally committed:

1. Stop further use of the exposed credential.
2. Inform the owner.
3. Recommend revoking or rotating the credential.
4. Follow an approved repository cleanup procedure.

Do not attempt to hide a security issue by silently rewriting repository history.

## 9. Accessibility and Performance

Every relevant implementation should consider:

- Semantic HTML.
- Keyboard accessibility.
- Visible focus states.
- Appropriate color contrast.
- Meaningful alternative text.
- Reduced-motion support.
- Responsive typography.
- Optimized images.
- Efficient client-side JavaScript.
- Stable layouts without unnecessary visual shifts.

Do not sacrifice accessibility or performance for decorative effects.

## 10. SEO and Analytics Rules

### SEO

- Use meaningful titles and descriptions.
- Generate appropriate canonical URLs.
- Use the confirmed production domain: `https://tranngocduyanh.id.vn`.
- Keep unpublished content out of the sitemap.
- Use accurate structured data only.
- Do not invent credentials, reviews, ratings, or affiliations.

### Analytics

Follow the analytics definitions in `TECHNICAL_SPEC.md`.

- Track meaningful interactions.
- Do not collect unnecessary personal information.
- Do not send private text as analytics parameters.
- Respect applicable consent and privacy configuration.
- Apply appropriate masking in session recordings.
- Do not add tracking events without a clear measurement purpose.

## 11. Task Execution Workflow

For every task, follow this workflow.

### Step 1 — Understand

- Read relevant documentation.
- Inspect existing code.
- Identify task scope.
- Identify dependencies and risks.

### Step 2 — Plan

Provide a short implementation plan when a task affects multiple files or system areas.

Identify files to create or modify, expected behavior, acceptance criteria, and validation requirements.

### Step 3 — Implement

- Work within the assigned scope.
- Keep changes focused.
- Follow existing conventions.
- Preserve unrelated functionality.
- Update documentation when behavior or architecture changes.

### Step 4 — Verify

Inspect `package.json` before assuming available scripts. Run the relevant configured checks, such as:

```bash
npm run lint
npm run typecheck
npm run validate:content
npm run build
```

Run relevant automated tests if available. Do not report a check as successful unless it was actually executed and passed.

### Step 5 — Report

Provide a completion report containing:

1. Objective.
2. Implementation summary.
3. Files created or modified.
4. Important technical decisions.
5. Validation commands executed.
6. Actual test results.
7. Known limitations.
8. Remaining work.

If a task is incomplete, state what remains and why.

## 12. Git and Pull Request Rules

- Do not directly modify `main` for normal development tasks.
- Use a separate task branch.
- Keep commits focused and descriptive.
- Open a pull request for review.
- Include implementation details and validation results.
- Do not merge without owner approval.
- Do not deploy unreviewed production changes.
- Do not force-push or rewrite shared history without explicit authorization.

## 13. Prohibited Autonomous Actions

Do not independently:

- Change the production domain.
- Change repository visibility.
- Delete important content or assets.
- Introduce authentication or a database.
- Replace the approved technology stack.
- Add paid third-party services.
- Purchase services or domains.
- Publish unapproved personal content.
- Change the website's personal positioning.
- Merge significant changes into production.
- Expose or remove private information without review.

Ask for approval when a requested task requires one of these actions.

## 14. Handling Ambiguity

When requirements are incomplete:

- Make reasonable, low-risk assumptions only when necessary.
- Clearly document assumptions.
- Avoid inventing personal information.
- Avoid irreversible changes.
- Ask the owner when an unresolved decision materially affects the result.

Do not repeatedly ask for information already available in project documentation.

## 15. Definition of Done

A task is complete only when:

- The requested behavior is implemented.
- Relevant specification requirements are respected.
- The code is maintainable.
- Relevant checks have been executed.
- No known critical regression is introduced.
- Changed files are documented.
- Limitations are disclosed.
- A reviewable pull request is available when appropriate.

A task is not complete merely because code has been generated.

## 16. Final Principle

The purpose of this agent is to help build and maintain the owner's long-term personal brand website.

Optimize for accuracy, thoughtful implementation, technical quality, brand consistency, maintainability, and owner control.

Do not optimize for generating the largest amount of code in the shortest time.

The owner remains the decision-maker for personal identity, content, product direction, and production changes.
