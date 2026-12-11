# HOPLITE_INITIAL_PROMPT.md
# Initial Repository Analysis Task — Duy Anh Personal Website

Use this prompt as the first task after connecting the public GitHub repository to Hoplite.

---

## Task

You are connected to the GitHub repository for Duy Anh's personal brand website.

Your first task is **documentation analysis and implementation planning only**. Do not build the full website yet.

The intended production domain is:

`https://tranngocduyanh.id.vn`

## 1. Read the Project Documentation

Read the following files from the repository:

1. `README.md`
2. `PRODUCT_SPEC.md`
3. `BRAND_IDENTITY.md`
4. `DESIGN_SYSTEM.md`
5. `UX_SPECIFICATION.md`
6. `CONTENT_SCHEMA.md`
7. `TECHNICAL_SPEC.md`
8. `DEVELOPMENT_ROADMAP.md`
9. `AGENTS.md`

Use these documents as the current approved product and technical direction.

## 2. Understand the Product

The website is a long-term personal brand platform, not merely a CV or conventional portfolio.

The V1 website must be English-only and should communicate:

- An analytical, independent, curious, and thoughtful individual.
- The ability and interest to connect data, business, technology, and creative thinking.
- A personal worldview and depth in both professional and personal life.
- Actual current capabilities through real projects, research, writing, and experiences.

The primary navigation is:

- Home
- About
- Projects
- Thoughts
- Journey
- Life
- Resume
- Contact

Research belongs inside Projects, not as a separate top-level navigation item.

## 3. Analyze Documentation Consistency

Check whether the documentation is consistent across:

- Product goals and V1 scope.
- Brand positioning and writing style.
- Visual direction and design tokens.
- Navigation and page structure.
- Content collections and metadata.
- Technology stack and repository architecture.
- GitHub, Hoplite, and Vercel workflow.
- Privacy and public repository rules.

Identify:

- Direct contradictions.
- Missing technical decisions that block initialization.
- Dependencies or compatibility questions.
- Requirements that are ambiguous or too broad.
- Risks of overengineering.

Do not silently rewrite the specifications to resolve conflicts. Report conflicts and propose specific corrections for owner approval.

## 4. Review the Existing Repository

Inspect the current repository and report:

- Existing files and directories.
- Whether the repository is empty or already contains application code.
- Whether a Next.js application already exists.
- Whether package configuration or lockfiles exist.
- Whether any content files or assets already exist.
- Whether any secrets or potentially private information appear to be committed.

Do not expose secret values in your report. If a possible secret is found, identify its file and type at a high level and alert the owner.

## 5. Propose the Initial Architecture

Based on the documentation, propose:

- A practical Next.js App Router directory structure.
- The MDX/content loading and validation approach.
- Zod schema organization.
- Shared layout and UI component boundaries.
- Theme implementation approach.
- Image and asset handling.
- SEO and analytics integration points.
- GitHub branch and pull request workflow.
- Vercel preview and production deployment workflow.

Check current package compatibility and the current documented Hoplite configuration format before recommending exact versions or configuration keys.

Do not invent Hoplite settings, framework APIs, or package commands. If something requires verification, identify it as an open item.

## 6. Prepare a Phased Implementation Plan

Recommend the first three implementation tasks in dependency order.

For each task, specify:

- Objective.
- Scope.
- Files likely to be created or modified.
- Acceptance criteria.
- Verification commands.
- Risks and assumptions.

The first implementation task should be small and foundational, such as initializing or verifying the Next.js application and baseline tooling. Do not begin with the complete homepage or the entire site.

## 7. Strict Boundaries

During this initial task:

- Do not implement the website.
- Do not install packages.
- Do not modify application code.
- Do not alter the specification files.
- Do not create or edit personal content.
- Do not invent personal details, projects, achievements, results, or images.
- Do not change repository visibility or settings.
- Do not change the production domain.
- Do not create paid services or external accounts.
- Do not merge anything into `main`.

You may create a working branch only if the Hoplite task environment requires one for analysis output. Prefer reporting the analysis in the task response without modifying repository files.

## 8. Required Final Report

Return a structured report with these sections:

1. **Repository Assessment** — what currently exists.
2. **Documentation Understanding** — concise summary of the agreed product and design.
3. **Consistency Review** — conflicts, gaps, and ambiguities.
4. **Proposed Architecture** — directory structure and technical approach.
5. **Technical Compatibility Checks** — what has been verified and what remains unverified.
6. **Top Three Implementation Tasks** — sequenced tasks with acceptance criteria.
7. **Risks and Recommendations** — practical risks and ways to manage them.
8. **Owner Decisions Required** — only decisions that genuinely block implementation.

Clearly distinguish verified findings from assumptions and recommendations.

Stop after delivering the report. Wait for the owner's approval before implementing the next task.
