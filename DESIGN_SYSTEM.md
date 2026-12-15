# DESIGN_SYSTEM.md
# Design System — Duy Anh Personal Website

## 1. Design Direction

### 1.1 Overall Direction

The visual identity combines:

- Modern Editorial.
- Minimalist.
- Artistic Personal Touch.

The website should feel like a contemporary editorial publication combined with a personal digital space. It should balance professional clarity with artistic expression.

The design should not resemble a conventional corporate portfolio, a generic developer template, or a social media profile.

### 1.2 Design Principles

- Minimal but not empty.
- Artistic but not visually overwhelming.
- Professional but not corporate.
- Personal but not overly decorative.
- Consistent without making every page look identical.
- Content-focused, with visual elements supporting the meaning of each page.

## 2. Color System

### 2.1 Primary Palette: Warm Editorial & Cobalt

The visual identity combines warm ivory, midnight navy, and cobalt blue, with ice blue for selected section surfaces and muted copper for restrained decorative details.

| Token | Color | Hex |
|---|---|---|
| Background | Warm Ivory | `#F7F5F0` |
| Surface | Paper White | `#FFFEFB` |
| Primary Text | Midnight Navy | `#111B2E` |
| Secondary Text | Slate Gray | `#536174` |
| Accent | Cobalt Blue | `#2458C5` |
| Accent Light | Ice Blue | `#DCE8FA` |
| Decorative Accent | Muted Copper | `#D59A72` |
| Border | Blue-tinted Gray | `#D5DEEB` |

### 2.2 Dark Mode

Dark mode should preserve the same visual identity while adjusting contrast and surface colors.

Dark theme tokens:

| Token | Color | Hex |
|---|---|---|
| Background | Midnight Ink | `#101827` |
| Surface | Deep Navy | `#18243A` |
| Primary Text | Cool White | `#F1F5FC` |
| Secondary Text | Blue Gray | `#B5C1D2` |
| Accent | Light Cobalt | `#91B1FF` |
| Accent Light | Deep Ice Blue | `#243653` |
| Decorative Accent | Soft Copper | `#DDA780` |
| Border | Muted Navy | `#354660` |

### 2.3 Color Usage

- Use Warm Ivory as the default page background and Midnight Navy for headings and strong text.
- Use Cobalt Blue selectively for emphasized words, links, active navigation, and primary actions.
- Use Ice Blue to create a gentle rhythm between selected sections and surfaces.
- Reserve Muted Copper for small decorative details; do not use it for essential text or controls.
- Use subtle gradients and geometric shapes sparingly; avoid excessive shadows, motion, and accent-colored backgrounds.
- Maintain sufficient contrast in both themes.
- Do not communicate meaning through color alone.
- Implement colors as semantic design tokens rather than scattered hardcoded values.

## 3. Typography

### 3.1 Typography Direction

Use a combination of Serif and Sans-serif typography.

- Serif typography for major headings and selected editorial statements.
- Sans-serif typography for body text, navigation, buttons, labels, and interface elements.

### 3.2 Suggested Font Pairing

| Role | Font | Usage |
|---|---|---|
| Editorial Heading | DM Serif Display | Hero headings, major page titles, editorial statements |
| Body & Interface | Manrope | Paragraphs, navigation, buttons, metadata, interface text |

Verify font availability, loading performance, and licensing before implementation. Use appropriate fallback fonts.

### 3.3 Typography Hierarchy

Suggested desktop scale:

| Element | Size |
|---|---:|
| Hero Heading | 64–80px |
| Page Heading | 48–64px |
| Section Heading | 32–40px |
| Card Heading | 20–24px |
| Body Large | 18px |
| Body | 16px |
| Metadata | 12–14px |

Mobile typography should scale down proportionally while maintaining comfortable readability.

### 3.4 Typography Rules

- Use generous line height for paragraphs.
- Avoid excessively long text lines.
- Use strong visual contrast between headings and body content.
- Keep paragraph widths comfortable for reading.
- Avoid using too many font weights or font styles.
- Use italic serif text selectively for editorial emphasis.

## 4. Layout and Spacing

### 4.1 Layout Philosophy

Use a hybrid layout system:

- Homepage: Editorial layout combined with Bento Grid.
- Project pages: Structured editorial layout.
- Thought pages: Reading-focused editorial layout.
- Journey page: Timeline or curated milestone layout.
- Life page: Flexible visual gallery.

### 4.2 Grid System

Suggested layout specifications:

| Property | Desktop | Tablet | Mobile |
|---|---:|---:|---:|
| Grid Columns | 12 | 8 | 4 |
| Maximum Content Width | 1200px | Fluid | Fluid |
| Side Padding | 48px | 32px | 20px |
| Grid Gap | 24px | 20px | 16px |

### 4.3 Spacing Scale

Use a consistent spacing scale based on multiples of 4px:

`4, 8, 12, 16, 24, 32, 48, 64, 80, 96px`.

Use generous vertical spacing between major sections.

### 4.4 Content Width

- Main editorial content: approximately 680–760px.
- General page content: approximately 1200px maximum.
- Navigation and footer: aligned to the primary content grid.

## 5. Visual Language and Imagery

### 5.1 Visual Direction

Abstract imagery and artistic graphics should be the dominant visual language.

Visuals may include:

- Abstract compositions.
- Experimental graphic forms.
- Geometric shapes.
- Artistic textures.
- Atmospheric gradients.
- Conceptual visual representations of ideas.
- Custom digital illustrations.

Personal photographs and lifestyle images should be used selectively to create a connection between the visual identity and the person behind the website.

### 5.2 Image Hierarchy

1. Abstract and artistic visuals.
2. Selected personal and lifestyle photography.
3. Project screenshots, diagrams, or contextual visuals when necessary.

### 5.3 Image Rules

- Every image should have a clear purpose.
- Avoid generic stock photography.
- Avoid decorative images that do not support the page's meaning.
- Maintain consistent visual treatment across image collections.
- Use appropriate image ratios depending on context.
- Provide meaningful alt text for informative images.
- Do not use personal photographs without explicit approval.

### 5.4 Artistic Consistency

Abstract visuals should share a recognizable visual language. Avoid mixing unrelated illustration styles, excessive gradients, random 3D assets, and inconsistent treatments.

The artistic layer should complement the editorial structure rather than compete with the content.

## 6. UI Components

### 6.1 Buttons

- Minimal appearance.
- Clear typography.
- Subtle hover and focus states.
- Consistent corner radius.
- Primary and secondary variants.

### 6.2 Cards

Cards should support different content types without forcing every item into the same visual template.

Possible types:

- Project Card.
- Thought Card.
- Journey Highlight.
- Life Gallery Card.
- Featured Content Card.

Use varied card sizes selectively on the homepage.

### 6.3 Navigation

- Minimal navigation structure.
- Clear active state.
- Consistent spacing.
- Responsive mobile menu.
- Theme toggle.
- No unnecessary decorative elements.

### 6.4 Tags and Status Labels

Use understated labels for content categories, project types, project statuses, topics, and tags. Prioritize readability over decoration.

### 6.5 Image Containers

- Consistent border radius.
- Carefully selected aspect ratios.
- Appropriate cropping.
- Support lightbox presentation where useful.

## 7. Motion and Interaction

### 7.1 Interaction Level

Moderate interactions are preferred. Animations should create polish and improve browsing without distracting from reading.

### 7.2 Recommended Interactions

- Subtle hover effects.
- Gentle content reveal.
- Smooth theme transitions.
- Small-scale page transitions.
- Interactive image galleries.
- Project card hover states.
- Subtle navigation feedback.

### 7.3 Motion Rules

- Use animation purposefully.
- Avoid excessive parallax and continuous movement.
- Keep transitions short and smooth.
- Respect reduced-motion accessibility preferences.
- Ensure content remains usable when animations are disabled.

## 8. Light and Dark Themes

- Light Mode is the default theme.
- Dark Mode is available through a visible theme toggle.
- Persist theme preference where technically appropriate.
- Both themes must maintain the same visual hierarchy and brand identity.
- Do not merely invert colors; adjust surfaces, contrast, borders, and accent colors intentionally.

## 9. Responsive Design

The visual system must work across desktop, tablet, and mobile.

Requirements:

- Flexible grids.
- Responsive typography.
- Adaptable image dimensions.
- Comfortable mobile spacing.
- Readable content widths.
- Responsive navigation.
- No horizontal overflow.

The visual identity should remain recognizable across all screen sizes.

## 10. Accessibility and Performance

- Maintain accessible color contrast.
- Support keyboard navigation.
- Provide visible focus states.
- Respect reduced-motion settings.
- Optimize image dimensions and formats.
- Load fonts efficiently.
- Avoid unnecessary animation libraries or oversized assets.
- Use semantic HTML and accessible UI patterns.

## 11. Design System Implementation

- Use centralized design tokens.
- Define color, typography, spacing, radius, and shadow variables.
- Reuse UI components where appropriate.
- Avoid scattered hardcoded visual values.
- Ensure light and dark themes share a consistent token structure.
- Keep visual components separate from content data.

## 12. Design Quality Principles

The final website should feel:

- Editorial rather than corporate.
- Artistic rather than generic.
- Minimal rather than empty.
- Personal rather than promotional.
- Consistent rather than repetitive.
- Expressive without sacrificing usability.

The design system should support a long-term personal brand that can evolve without requiring a complete visual redesign.
