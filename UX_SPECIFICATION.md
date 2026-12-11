# UX_SPECIFICATION.md
# User Experience Specification — Duy Anh

## 1. UX Goals

The website should help visitors quickly understand who Duy Anh is, explore his work and ideas, evaluate his current capabilities, and discover opportunities for meaningful connection or collaboration.

The experience should balance professional clarity with personal exploration. It should not feel like a conventional CV website, a technical dashboard, or a collection of disconnected content pages.

## 2. Language

- V1 uses English only.
- All navigation labels, interface elements, public content, and metadata use English.
- No language switcher is required.
- No Vietnamese content routes or translation management system are required in V1.
- The architecture may remain extensible for another language in the future, but multilingual support is out of scope for V1.

## 3. Information Architecture

### 3.1 Primary Navigation

The primary navigation contains:

- Home
- About
- Projects
- Thoughts
- Journey
- Life
- Resume
- Contact

Research is not a standalone navigation item. Research-related work is presented within Projects as a project category or type.

The navigation should remain simple and easy to scan. On smaller screens, it should collapse into a mobile navigation menu.

### 3.2 Page Structure

#### Home

The main introduction and discovery page.

Suggested sections:

- Hero / Personal Introduction.
- About Preview.
- Current Interests or Currently Exploring.
- Selected Projects.
- Recent Thoughts.
- Journey Highlights.
- Life and Interests Preview.
- Contact / Collaboration Invitation.

#### About

A deeper introduction to the person behind the website.

Suggested content:

- Personal introduction.
- Background and current direction.
- Areas of interest.
- Values and personal philosophy.
- Current focus.

#### Projects

A collection of professional, technical, academic, business-related, research, and experimental work.

Projects may include:

- Data and analytics projects.
- Technology and AI experiments.
- Business and operations projects.
- Research projects.
- Other personal or collaborative initiatives.

Research is part of the Projects structure, not a separate top-level section.

Projects should support these statuses:

- Planning.
- In Progress.
- Completed.
- On Hold.
- Archived.

Status labels communicate the actual development state, not quality.

#### Thoughts

A space for ideas, opinions, reflections, and learning.

It supports three complementary formats:

- **Personal Journal:** Chronological experiences and reflections.
- **Editorial Articles:** Focused discussions of topics, arguments, or perspectives.
- **Learning Notes:** Knowledge, discoveries, and lessons collected through learning.

These formats should be distinguishable through metadata or presentation without requiring three separate top-level navigation items.

#### Journey

A timeline or curated record of personal and professional development.

Possible content:

- Important milestones.
- Education and career development.
- Significant experiences.
- Changes in interests or direction.
- Challenges and lessons learned.
- Achievements with context.

Prioritize meaningful context over simply listing dates and achievements.

#### Life

A personal space for interests, experiences, and activities beyond professional work.

Possible content:

- Personal photography.
- Hobbies and interests.
- Experiences and selected moments.
- Personal reflections connected to life outside work.

This page should add personality without becoming an unstructured social media feed.

#### Resume

A concise professional overview.

Possible content:

- Current professional summary.
- Education.
- Skills.
- Relevant experience.
- Selected achievements.
- Downloadable CV in PDF format.

The Resume page complements the broader personal brand rather than defining the entire website.

#### Contact

A clear way to connect.

Possible content:

- Email contact.
- Professional and social profiles.
- Collaboration interests.
- A short invitation to get in touch.

V1 uses contact links rather than a contact form.

## 4. Project Detail Experience

Every project detail page should support the following sections:

1. **Overview:** What the project is about and what problem, opportunity, or question it addresses.
2. **Motivation:** Why the project was started and why it matters.
3. **Approach:** The reasoning, methods, workflow, and major implementation steps.
4. **Tools and Skills:** The actual tools, technologies, methods, and skills used.
5. **Challenges:** Difficulties, limitations, decisions, and unresolved issues.
6. **Results:** The actual output, findings, product, or measurable results where available.
7. **Reflection:** What was learned, what could be improved, and what might be explored next.

The page may omit sections that are not relevant or not yet available. Ongoing projects must be allowed to document their current process without requiring completed results.

## 5. Content Discovery

Visitors should be able to explore content through:

- Featured content on the homepage.
- Project categories or tags.
- Content type labels.
- Chronological ordering where appropriate.
- Related content links.
- Clear calls to action between relevant pages.

A visitor reading a project should be able to discover related thoughts, learning notes, or other projects when relevant.

Content discovery should remain lightweight in V1. Advanced search, recommendation algorithms, and complex filtering are not required.

## 6. Interaction and Navigation Principles

- Navigation labels should be clear and consistent.
- Important content should be reachable without excessive navigation.
- Visitors should understand where they are within the website.
- Cards and links should communicate clearly that they are interactive.
- Animations should support orientation and feedback, not distract from content.
- External links should be visually distinguishable from internal navigation.
- Provide clear paths to Resume and Contact.

## 7. Responsive Experience

The website must support desktop, tablet, and mobile.

Responsive behavior should include:

- Adaptable navigation.
- Flexible content grids.
- Readable typography at all screen sizes.
- Properly scaled images and media.
- Comfortable touch targets on mobile.
- No horizontal overflow.

The mobile experience should retain the site's editorial character rather than simply compressing the desktop layout.

## 8. Accessibility and Usability

- Use semantic page structure and headings.
- Provide meaningful alternative text for informative images.
- Maintain sufficient color contrast.
- Ensure keyboard-accessible navigation and controls.
- Provide visible focus states.
- Respect reduced-motion preferences.
- Use descriptive link labels.
- Avoid communicating project status through color alone.

## 9. UX Design Principles

### Identity First

Visitors should understand the person behind the website before being presented with a long list of credentials.

### Clear but Exploratory

Navigation should be predictable, while content presentation should encourage discovery.

### Process over Presentation

Projects and reflections should show how ideas develop, not just display polished final outcomes.

### Professional and Personal Balance

Professional work and personal interests should coexist without making the website feel fragmented.

### Evolving Experience

The information architecture should support new projects, interests, and content formats over time.

## 10. V1 UX Scope

Included:

- English-only navigation and content.
- Responsive layouts.
- Homepage content discovery.
- Project listings and project detail pages.
- Thoughts and learning content.
- Journey and Life pages.
- Resume and Contact pages.
- Project status labels.
- Related content links.
- Moderate interactions and animations.

Deferred:

- Multilingual support.
- User accounts.
- Comments and community features.
- Advanced search.
- Personalized content recommendations.
- Complex content filtering.
- Admin dashboard.

## 11. Open UX Decisions

These details may be finalized during implementation without changing the core information architecture:

- Exact homepage section order.
- Whether category selection uses tabs, filters, or category pages.
- The visual treatment of the Journey timeline.
- The content card layout for different content types.
