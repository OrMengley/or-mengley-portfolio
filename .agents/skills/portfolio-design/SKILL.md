---
name: portfolio-design
description: Guides the design, review, and redesign of modern professional developer portfolios, including visual storytelling, responsive layouts, typography, project showcases, and case studies.
---

# Portfolio Design Skill (`portfolio-design`)

This skill guides the inspection, design direction, review, and implementation of high-impact, editorial-grade frontend developer portfolios. It is tailored for **Or Mengley's Portfolio** and similar modern engineering showcases built with **Next.js, TypeScript, Tailwind CSS, shadcn/ui, and Lucide**.

Before proposing or executing visual changes, consult [kouprey-design-reference.md](./references/kouprey-design-reference.md) for visual storytelling, typographic scale, layout spacing, contextual color tinting, and interaction patterns.

---

## Project Context & Positioning

- **Portfolio Owner**: Or Mengley
- **Positioning**: Frontend Developer | React, Next.js & Firebase | Business Application Specialist
- **Core Stack**: Next.js (App Router), TypeScript, Tailwind CSS, `shadcn/ui`, Lucide Icons
- **Completed Flagship Case Studies**:
  1. **TK Custom Admin** (Enterprise Administration & Management)
  2. **School Attendance Management System** (EdTech & Institutional Operations)
  3. **Car Accessories POS** (Retail Point-of-Sale & Inventory Workflow)

Every design decision must reinforce this identity: **an engineer who transforms complex real-world business operations into clear, reliable, high-craft web applications.**

---

## 1. How to Inspect an Existing Portfolio Before Making Changes

Never jump straight into rewriting JSX or Tailwind classes. Perform a structured audit first:

1. **Map the Architecture & Component Tree**:
   - Inspect [`app/page.tsx`](../../../app/page.tsx), [`app/layout.tsx`](../../../app/layout.tsx), [`app/globals.css`](../../../app/globals.css), and the section components under `components/sections/`, `components/navigation/`, `components/layout/`, `components/case-study/`, and `components/ui/`.
   - Identify how theme variables, fonts, colors, and `shadcn/ui` primitives are currently configured.
2. **Inventory Factual Content & Assets**:
   - Catalog all existing copy, metrics, role descriptions, tech stack badges, external links, and screenshot paths under `public/`.
   - Note how case studies are triggered and rendered (e.g., modal vs. dedicated route, shared overview components vs. project-specific sections).
3. **Diagnose Visual & UX Friction**:
   - Check for flat visual hierarchy (headings that look too similar to body text), cramped vertical rhythm, uniform card grids that lack focal points, unframed screenshots that blend into backgrounds, or cluttered badge lists.

---

## 2. How to Create a Design Direction

Establish a clear, cohesive design direction before modifying components:

1. **Consult the Visual Reference**:
   - Review [kouprey-design-reference.md](./references/kouprey-design-reference.md) to adapt agency-caliber editorial rhythm—bold typographic statements, generous framing, contextual per-project color accents, and purposeful narrative pacing—into a software engineering context.
2. **Define the Aesthetic Polarity**:
   - Combine **Executive Technical Clarity** (clean grids, crisp `1px` borders, readable metrics, structured system workflows) with **Bold Editorial Presence** (confident display typography, high-contrast section transitions, tactile hover affordances).
3. **Establish a Color & Surface System**:
   - Use a disciplined core palette (deep charcoal/navy darks, crisp alabaster/white light surfaces, neutral slate body text, and one signature high-energy primary accent).
   - Assign **contextual per-project accent tokens** for the three flagship case studies so each project card and case study view has a distinct visual signature while sharing a unified layout system.

---

## 3. How to Improve Visual Hierarchy and Typography

Typography should do 70% of the visual heavy lifting:

1. **Contrast Through Weight and Scale, Not Font Sprawl**:
   - Rely on 1 primary geometric/grotesque sans-serif font family (plus 1 monospace font for technical labels, metrics, and code/stack metadata).
   - Create dramatic contrast between section display titles (`font-extrabold` or `font-black`, tight tracking `tracking-tight`, tight leading `leading-[1.05]`) and body copy (`text-base` or `text-lg`, `leading-relaxed`, muted foreground color).
2. **Three-Tier Heading Structure**:
   - **Eyebrow / Kicker**: Small uppercase or monospace label (`text-xs font-semibold uppercase tracking-widest text-primary`) that announces the section context (e.g., `01 / SELECTED SYSTEMS`, `CASE STUDY`).
   - **Display Headline**: Statement-level `h1` or `h2` that communicates value or narrative intent rather than generic one-word labels.
   - **Supporting Lead**: Concise 1–2 sentence summary constrained to `60ch–68ch` max-width.
3. **Scannable Technical Copy**:
   - Replace dense paragraphs with scannable bullet points, bold lead-in phrases, and key-value metadata grids.

---

## 4. How to Structure Project Showcases and Case Studies

Business applications must be presented as high-value engineering systems, not just static thumbnails:

### Project Showcase (Homepage / Archive)
- **Editorial Bento or Featured Split Layout**: Give flagship projects breathing room (`rounded-2xl` or `rounded-3xl`, generous internal padding, and subtle contextual accent tints).
- **Clear Card Anatomy**:
  1. **Domain & Role Tag**: e.g., *Retail POS System*, *EdTech Operations*, *Enterprise Admin*.
  2. **Project Title & Concise Value Hook**: What business problem the system solves in one sentence.
  3. **Curated Tech Stack Pills**: Highlight the 3–5 primary technologies (e.g., React, Next.js, Firebase, TypeScript, Tailwind) without overflowing.
  4. **Framed Visual Preview**: High-resolution application screenshot inside a clean browser/window frame or elevated stage.
  5. **Directional CTA**: Clear action prompt (e.g., `View Case Study ↗`) with an animated diagonal arrow icon from `lucide-react`.

### Case Study Presentation
Follow a structured executive narrative arc across all three projects (**TK Custom Admin**, **School Attendance Management System**, **Car Accessories POS**):
1. **Hero & Executive Summary**: Project title, business domain, role, timeline/status, core stack, and a hero UI showcase.
2. **The Business Challenge**: What operational bottleneck, manual process, or user pain point existed before.
3. **Architecture & UX Approach**: How the frontend architecture, state management, Firebase integration, and UI workflows were designed to solve it.
4. **Key Modules & Visual Walkthrough**: Categorized feature breakdowns paired with well-composed, captioned screenshots (using 1-up wide frames and 2-up/3-up comparison grids).
5. **Impact & Key Takeaways**: Concrete operational improvements, workflow speedups, or reliability gains, followed by navigation to the next case study.

---

## 5. How to Implement Responsive Layouts

Design mobile-first and scale up proportionally across breakpoints (`sm`, `md`, `lg`, `xl`, `2xl`):

1. **Proportional Spacing & Radius Scaling**:
   - Scale container padding (`px-4 sm:px-6 lg:px-8`), section spacing (`py-16 md:py-24 lg:py-32`), grid gaps (`gap-4 md:gap-6 lg:gap-8`), and border radii (`rounded-xl md:rounded-2xl lg:rounded-3xl`) smoothly across viewports.
2. **Adaptive Grids**:
   - Collapse multi-column bento showcases, comparison galleries, and metadata tables into clean single-column (`grid-cols-1`) stacks on mobile and 2-to-3 columns on tablet/desktop.
3. **Screenshot Legibility on Small Screens**:
   - Never let desktop dashboard screenshots shrink into unreadable slivers or cause horizontal page overflow (`overflow-x-hidden`). Use appropriate aspect-ratio wrappers, padded frames, or interactive lightbox/modal views so mobile users can inspect UI details.
4. **Touch-Friendly Navigation & Modals**:
   - Ensure mobile navigation drawers and case study modals (`CaseStudyModal`) have comfortable touch targets (`min-h-11 min-w-11`), smooth scrolling, and an easily reachable close button.

---

## 6. How to Use Motion and Interactions Appropriately

Motion should guide attention and reward interaction without slowing down the user:

1. **Disciplined Entrance Reveals**:
   - Use subtle `fade-up` (`translate-y-4 opacity-0` -> `translate-y-0 opacity-100`) or `soft-scale` (`scale-[0.98]` -> `scale-100`) transitions with smooth exponential easing (`cubic-bezier(0.16, 1, 0.3, 1)`).
   - Trigger scroll reveals **once** on viewport entry. Never hide content permanently if JavaScript is delayed, and never re-trigger distracting animations every time the user scrolls up and down.
2. **Tactile Hover Micro-Interactions**:
   - On project cards: combine a subtle border highlight, gentle image zoom (`group-hover:scale-[1.03] transition-transform duration-500 ease-out`), and directional arrow shift (`group-hover:translate-x-0.5 group-hover:-translate-y-0.5`).
   - On buttons and links: provide crisp color/background feedback and clear focus states.
3. **Avoid Visual Gimmicks**:
   - Do not add heavy WebGL shaders, intrusive custom cursors, mouse trails, or scroll-jacking that interferes with native browser scrolling or distracts from the application screenshots.

---

## 7. How to Maintain Accessibility

Professional frontend engineering requires exemplary accessibility (`a11y`):

1. **Semantic HTML & Landmarks**:
   - Maintain a logical heading hierarchy (`h1` -> `h2` -> `h3` without skipping levels for visual sizing) and semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`).
2. **Color Contrast**:
   - Ensure all text meets WCAG AA contrast ratios (`4.5:1` for normal text, `3:1` for large text and UI components) in both light and dark sections, especially when placing text over tinted project cards.
3. **Keyboard & Screen Reader Support**:
   - Every interactive card, modal trigger, filter, and navigation button must be keyboard-reachable (`Tab`, `Enter`, `Space`, `Escape` for modals) with visible `:focus-visible` rings.
   - Provide descriptive `alt` text for all project screenshots and `aria-label` attributes for icon-only buttons.
4. **Reduced Motion Respect**:
   - Always respect user motion preferences using `motion-safe:` / `motion-reduce:` utilities or `@media (prefers-reduced-motion: reduce)` so animations gracefully disable when requested.

---

## 8. How to Preserve Factual Project Information

Design improvements must **never** fabricate or corrupt portfolio facts:

1. **Strict Content Integrity**:
   - Preserve Or Mengley's exact name, professional title, contact details, work history, and technical skills.
   - Keep all factual details of **TK Custom Admin**, **School Attendance Management System**, and **Car Accessories POS** accurate (their real features, tech stacks, problem statements, and outcomes).
2. **Screenshot & Asset Preservation**:
   - Never replace real project screenshots with generic stock photos or unrelated placeholder mockups.
   - Never crop out critical UI context from existing project screenshots; enhance how they are *framed, grouped, and captioned*, not what they depict.
3. **Editorial Refinement Only When Requested**:
   - You may tighten typographic formatting (e.g., breaking a long paragraph into a headline + bullet list for readability), but never invent unverified metrics, fake client testimonials, or non-existent features.

---

## 9. How to Verify Desktop, Tablet, and Mobile Layouts

Before marking any portfolio design or redesign task complete, perform a multi-viewport verification:

1. **Static & Build Verification**:
   - Run TypeScript typechecking (`npx tsc --noEmit`) and linting/build checks to ensure zero broken imports, missing props, or invalid Tailwind classes.
2. **Viewport Matrix Inspection**:
   - Verify layout integrity across three target viewport classes:
     - **Desktop (`1440px+` and `1280px`)**: Check max-width alignment, multi-column grid balance, hover states, and readable line lengths.
     - **Tablet (`768px` – `1024px`)**: Check 2-column transitions, navigation bar wrapping/drawer behavior, and card padding.
     - **Mobile (`375px` – `430px`)**: Check single-column stacking, heading wrapping (no awkward single-word orphans or clipped uppercase words), modal scrollability, and zero horizontal overflow.
3. **Interactive State Check**:
   - Test opening and closing each of the three case studies, keyboard navigation, and theme/scroll state transitions.

---

## 10. How to Avoid Unnecessary Dependencies and Overdesign

Keep the codebase lean, maintainable, and fast:

1. **Use the Existing Stack First**:
   - Build layouts, animations, and interactive primitives using **Tailwind CSS**, existing **`shadcn/ui`** components, **Lucide** icons, and native CSS features (CSS Grid, Flexbox, Custom Properties, `@keyframes`, `IntersectionObserver`).
   - Do **not** install heavy animation libraries (e.g., GSAP, Three.js, Lottie, Swiper) unless explicitly requested by the user.
2. **Restraint Over Decoration**:
   - Every border, gradient, badge, and animation must serve hierarchy or comprehension. If a decorative element competes with the project screenshots or slows down scanning, remove it.
3. **Clean Component Boundaries**:
   - Keep section components modular and readable. Extract shared visual patterns (like `SectionHeader`, `ProjectCard`, or `BrowserFrame`) cleanly rather than duplicating complex class strings across files.

