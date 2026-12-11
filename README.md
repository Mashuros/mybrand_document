# Duy Anh — Personal Brand Website

A long-term personal brand website documenting my projects, thoughts, learning journey, research, and interests.

**Production domain:** https://tranngocduyanh.id.vn  
**Status:** Pre-development — product and technical specifications are being prepared.

## Purpose

This website is intended to communicate the person behind the work, not just present a conventional CV. It will bring together interests in data and analytics, technology and AI, personal development, and selected aspects of life.

## Personal Statement

> Curious mind. Analytical thinking.

## Planned Technology

- Next.js App Router
- TypeScript
- Tailwind CSS
- Motion
- MDX
- Zod
- GitHub for source control
- Hoplite for AI-assisted development
- Vercel for deployment

The exact package versions and implementation details will be selected during project initialization, after compatibility checks.

## Project Documentation

The root of this repository contains the project specifications:

| File | Purpose |
|---|---|
| `PRODUCT_SPEC.md` | Product goals, audience, scope, and success criteria |
| `BRAND_IDENTITY.md` | Personal positioning, personality, voice, and brand principles |
| `DESIGN_SYSTEM.md` | Colors, typography, layout, imagery, components, and motion |
| `UX_SPECIFICATION.md` | Navigation, page structure, content discovery, and user experience |
| `CONTENT_SCHEMA.md` | Content collections, metadata, categories, and validation rules |
| `TECHNICAL_SPEC.md` | Technology stack, architecture, integrations, and deployment |
| `DEVELOPMENT_ROADMAP.md` | Development phases and acceptance criteria |
| `AGENTS.md` | Instructions and guardrails for AI coding agents |
| `HOPLITE_INITIAL_PROMPT.md` | First task prompt for Hoplite |

## Planned Content Collections

```text
content/
├── projects/
├── thoughts/
├── journey/
└── life/
```

All public website content will be in English in V1. Research work is presented within Projects rather than as a separate top-level section.

## Development Workflow

1. Keep the specifications aligned with approved decisions.
2. Use Hoplite for bounded development tasks on a separate branch.
3. Review the code and preview deployment.
4. Merge approved changes into `main`.
5. Use Vercel to deploy the production branch.

Do not merge AI-generated changes without reviewing them.

## Repository Visibility and Privacy

This repository is public. Treat every committed file as publicly readable, including drafts and files marked `published: false` in content metadata.

Do not commit secrets, API keys, private credentials, confidential documents, private photographs, or personal information that has not been approved for publication.

No open-source license is selected for this repository at this time. Public visibility does not itself grant a general license to reuse the code, writing, or media.

## Current Status

The repository is being prepared for the initial development phase. The website has not yet been implemented or deployed.
