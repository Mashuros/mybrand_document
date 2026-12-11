# CONTENT_SCHEMA.md
# Content Schema — Duy Anh Personal Website

## 1. Purpose

This document defines how website content is structured, stored, categorized, and connected.

The website uses Markdown and MDX files as its primary content source. Content must remain separate from UI components so that content can be created, updated, reorganized, or redesigned without rewriting the entire presentation layer.

## 2. Content Architecture

The website has four primary content collections:

```text
content/
├── projects/
├── thoughts/
├── journey/
└── life/
```

### 2.1 Projects

Contains professional, academic, technical, business-related, research, and experimental projects. Research is included as a project type or category rather than a separate content collection or top-level navigation item.

### 2.2 Thoughts

Contains personal journal entries, editorial articles, and learning notes.

### 2.3 Journey

Documents educational, professional, and personal development over time. Achievements are included in Journey as a milestone type rather than maintained as a separate collection.

### 2.4 Life

Contains selected personal interests, experiences, photographs, and activities outside professional work.

## 3. Content Format

- Use `.md` for simple text-based content.
- Use `.mdx` when a page requires embedded interactive or reusable components.
- Each content file must contain structured frontmatter metadata.
- Content files should use predictable naming and URL slugs.
- Metadata must be validated before content is rendered.
- Content should not contain presentation-specific styling unless explicitly required by a reusable MDX component.

## 4. Shared Metadata

The following fields may be shared across content collections where relevant.

| Field | Type | Required | Purpose |
|---|---|---|---|
| `title` | String | Yes | Content title |
| `slug` | String | Yes | Unique URL identifier |
| `date` | Date | Yes | Publication or event date |
| `updatedAt` | Date | No | Most recent content update |
| `description` | String | Yes | Short content summary |
| `coverImage` | Object | No | Main visual for the content |
| `tags` | Array of strings | No | Search and topic labels |
| `featured` | Boolean | No | Whether content can appear in featured sections |
| `published` | Boolean | Yes | Whether content is publicly visible |

Use ISO 8601 date format (`YYYY-MM-DD`) unless a more specific timestamp is required.

Draft content must use `published: false` and must not appear in public listings, related-content suggestions, or sitemap entries.

**Public repository warning:** `published: false` only hides a draft from the deployed website. It does not make the source file private on GitHub. Do not commit sensitive or confidential drafts to this public repository.

## 5. Projects Schema

### 5.1 Project Categories

Projects can belong to one or more categories:

- `data-analytics`: Data analysis, statistics, business intelligence, and analytical work.
- `technology-ai`: Software, AI, automation, technical systems, and technology experiments.
- `business-operations`: Business problems, business strategy, operations, logistics, and process improvement.
- `research`: Academic research, scientific inquiry, research methodology, and applied studies.
- `other-experiments`: Exploratory work that does not fit the other categories.

### 5.2 Multi-category Rules

A project may belong to multiple categories only when its actual work meaningfully supports each category. Each assigned category must correspond to a relevant contribution, component, methodology, or problem addressed within the project.

For example, a project combining an AI workflow and analytical evaluation may belong to both Technology & AI and Data & Analytics, provided both are substantial parts of the work.

The project should not be assigned to a category merely because it uses a tool associated with that field.

Use the following optional metadata to explain the relevance of each category:

```yaml
primaryCategory: technology-ai

categories:
  - technology-ai
  - data-analytics

categoryHighlights:
  - category: technology-ai
    contribution: "Designed and implemented the AI workflow."
  - category: data-analytics
    contribution: "Developed the analytical process used to evaluate outputs."
```

Rules:

- `primaryCategory` must be one of the assigned categories.
- Every entry in `categoryHighlights` must reference an assigned category.
- Category highlights should describe real contributions, not promotional claims.
- A secondary category should only be included when there is meaningful work to support it.
- The project detail page may emphasize different components depending on the visitor's selected category or the project's main focus.

### 5.3 Project Status

| Status | Meaning |
|---|---|
| `planning` | The project is being planned. |
| `in-progress` | The project is actively being developed. |
| `completed` | The project has reached a completed state. |
| `on-hold` | Development is temporarily paused. |
| `archived` | The project is no longer actively maintained but remains part of the owner's record. |

Status describes the project's development state, not its quality or success.

### 5.4 Project Metadata

| Field | Type | Required | Purpose |
|---|---|---|---|
| `title` | String | Yes | Project name |
| `slug` | String | Yes | Unique URL identifier |
| `description` | String | Yes | Short overview |
| `date` | Date | Yes | Project start or publication date |
| `updatedAt` | Date | No | Latest update |
| `status` | Enum | Yes | Project status |
| `primaryCategory` | Enum | Yes | Main project category |
| `categories` | Array | Yes | All relevant categories |
| `categoryHighlights` | Array | No | Contribution associated with each category |
| `tags` | Array | No | Related topics and technologies |
| `coverImage` | Object | No | Project cover visual |
| `featured` | Boolean | No | Whether to feature the project |
| `published` | Boolean | Yes | Public visibility |
| `startDate` | Date | No | Actual project start date |
| `endDate` | Date | No | Actual completion date |
| `collaborators` | Array | No | Collaborators, when appropriate |
| `repositoryUrl` | URL | No | Source code repository |
| `demoUrl` | URL | No | Live demo or product |

Omit optional fields when they are not applicable. Do not invent repository links, results, collaborators, or completion dates.

### 5.5 Project Detail Structure

Each project should support:

1. Overview.
2. Motivation.
3. Approach.
4. Tools & Skills.
5. Challenges.
6. Results.
7. Reflection.

The page may omit sections that are not relevant or not yet available. Ongoing projects must be allowed to document their current process without requiring completed results.

### 5.6 Example Project Frontmatter

```yaml
---
title: "Example AI Analytics Project"
slug: "example-ai-analytics-project"
description: "An experimental project combining AI workflows and analytical evaluation."
date: "2026-10-01"
updatedAt: "2026-10-15"
status: "in-progress"
primaryCategory: "technology-ai"
categories:
  - "technology-ai"
  - "data-analytics"
categoryHighlights:
  - category: "technology-ai"
    contribution: "Developing the AI workflow."
  - category: "data-analytics"
    contribution: "Designing the analytical evaluation process."
tags:
  - "AI"
  - "Automation"
  - "Data Analysis"
featured: false
published: false
---
```

This example is a structural template only. It must not be treated as a real project or published as personal information.

## 6. Thoughts Schema

### 6.1 Content Formats

Each thought entry must have one primary content format.

| Format | Purpose |
|---|---|
| `journal` | Personal experiences, chronological reflections, and observations |
| `article` | Focused discussion, arguments, and independent perspectives |
| `learning-note` | Knowledge, discoveries, methods, and lessons gathered through learning |

These formats should be represented through metadata, not separate top-level navigation sections.

### 6.2 Thoughts Metadata

| Field | Type | Required | Purpose |
|---|---|---|---|
| `title` | String | Yes | Entry title |
| `slug` | String | Yes | Unique URL identifier |
| `description` | String | Yes | Short summary |
| `date` | Date | Yes | Publication date |
| `updatedAt` | Date | No | Latest update |
| `format` | Enum | Yes | Journal, article, or learning note |
| `tags` | Array | No | Related topics |
| `coverImage` | Object | No | Optional visual |
| `relatedProjects` | Array of slugs | No | Related project references |
| `featured` | Boolean | No | Whether to feature the entry |
| `published` | Boolean | Yes | Public visibility |

### 6.3 Project Connections

Thought entries may link to one or more relevant projects.

Example:

```yaml
relatedProjects:
  - "example-ai-analytics-project"
```

Rules:

- References must point to valid project slugs.
- Add links only when there is a meaningful relationship.
- Project pages may display related thoughts.
- Thought pages may display linked projects.
- Broken references should be detected during content validation.

### 6.4 Example Thoughts Frontmatter

```yaml
---
title: "Understanding the Changing Role of Data Analysts"
slug: "changing-role-of-data-analysts"
description: "A reflection on analytical work, technology, and changing market expectations."
date: "2026-11-01"
format: "article"
tags:
  - "Data Analytics"
  - "Career"
  - "Technology"
relatedProjects: []
featured: false
published: false
---
```

## 7. Journey Schema

### 7.1 Purpose

Journey documents meaningful developments across education, career, projects, achievements, and personal growth. Achievements are represented as a Journey type rather than a separate content collection.

### 7.2 Journey Types

Supported values:

- `education`
- `career`
- `achievement`
- `milestone`
- `experience`

### 7.3 Journey Metadata

| Field | Type | Required | Purpose |
|---|---|---|---|
| `title` | String | Yes | Milestone title |
| `slug` | String | Yes | Unique identifier |
| `description` | String | Yes | Short context |
| `date` | Date | Yes | Event date |
| `type` | Enum | Yes | Journey type |
| `organization` | String | No | Institution or organization |
| `relatedProjects` | Array of slugs | No | Relevant projects |
| `coverImage` | Object | No | Optional image |
| `featured` | Boolean | No | Highlight selection |
| `published` | Boolean | Yes | Public visibility |

### 7.4 Journey Content

Journey entries should explain:

- What happened.
- Why it was meaningful.
- What the owner contributed or experienced.
- What changed or was learned.

Avoid presenting Journey as a simple list of achievements without context.

### 7.5 Example Journey Frontmatter

```yaml
---
title: "An Important Learning Milestone"
slug: "important-learning-milestone"
description: "A milestone in the owner's learning journey."
date: "2026-09-01"
type: "milestone"
featured: false
published: false
---
```

This example is a template, not a verified personal milestone.

## 8. Life Schema

### 8.1 Purpose

Life is a personal collection for interests, experiences, hobbies, and selected moments beyond professional work.

### 8.2 Content Types

Suggested values:

- `interest`
- `experience`
- `gallery`
- `reflection`

### 8.3 Life Metadata

| Field | Type | Required | Purpose |
|---|---|---|---|
| `title` | String | Yes | Entry title |
| `slug` | String | Yes | Unique identifier |
| `description` | String | Yes | Short summary |
| `date` | Date | Yes | Entry date |
| `type` | Enum | Yes | Life content type |
| `tags` | Array | No | Interests or topics |
| `images` | Array | No | Related images |
| `featured` | Boolean | No | Whether to feature the entry |
| `published` | Boolean | Yes | Public visibility |

Life content may use a more visual layout than professional content.

## 9. Image and Media Management

### 9.1 Storage Strategy

Use a hybrid storage approach:

- Store important and frequently used website images inside the project repository.
- Use external media URLs only when they provide a clear benefit.
- Do not make essential website visuals dependent on unreliable external links.

### 9.2 Suggested Asset Structure

```text
public/
└── images/
    ├── profile/
    ├── abstract/
    ├── projects/
    │   └── project-slug/
    ├── thoughts/
    │   └── article-slug/
    ├── journey/
    └── life/
        └── entry-slug/
```

### 9.3 Image Metadata

When an image is used, store relevant information such as:

- `src`: Image path or external URL.
- `alt`: Meaningful alternative text.
- `caption`: Optional image caption.
- `credit`: Optional image creator or source attribution.

Decorative images should use empty alternative text when appropriate.

### 9.4 Image Rules

- Use descriptive and predictable file names.
- Optimize images before publishing.
- Prefer modern web image formats when appropriate.
- Avoid duplicate assets.
- Do not use personal photographs without approval.
- Do not publish private or sensitive information in images.
- Keep image references independent from page layout.

## 10. Content Naming and Organization

- Use lowercase, hyphen-separated slugs.
- Avoid spaces and special characters in file names.
- Keep each content entry in its own file.
- Use descriptive asset folder names.
- Do not reuse the same slug within a collection.
- Avoid unnecessary nested folders.
- Keep content metadata consistent.

## 11. Content Validation

Content must be validated before rendering.

Validation should check:

- Required metadata fields.
- Valid dates.
- Valid enum values.
- Unique slugs.
- Valid project category assignments.
- Valid primary category.
- Valid category highlight references.
- Valid related project references.
- Valid image paths and URL formats.
- Valid publication status.

Invalid published content should produce a clear build-time error or validation report.

Draft content must not appear in public-facing pages.

## 12. Content Integrity Rules

- Never invent personal achievements, experiences, project results, or collaborators.
- Distinguish completed work from ongoing experiments.
- Do not present planned work as completed work.
- Do not exaggerate skill levels or project impact.
- Use actual evidence when reporting measurable results.
- Allow incomplete projects to be documented honestly.
- Keep private or sensitive personal information out of public content unless explicitly approved.

## 13. Long-term Maintainability

The schema should allow future expansion without requiring a complete content migration.

Potential future additions include:

- Additional content types.
- More detailed project metadata.
- Content search.
- Related content recommendations.
- Additional media formats.
- New categories and tags.

Any schema changes should remain backward-compatible where practical and be reflected in validation logic and documentation.
