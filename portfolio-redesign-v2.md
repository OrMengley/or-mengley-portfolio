
Use the portfolio-design workspace skill.

Read:
- .agents/skills/portfolio-design/SKILL.md
- .agents/skills/portfolio-design/references/kouprey-design-reference.md
- The completed Portfolio Visual & UX Design Audit Report.

TASK: Begin Phase 0 and Phase 1 only.

PHASE 0 — PROTECT THE CURRENT PORTFOLIO

1. Inspect git status.
2. Check the current branch.
3. Check for uncommitted changes.
4. If the working tree is clean, create a new branch:
   feature/portfolio-redesign-v2
5. If there are uncommitted changes, STOP and report them.
6. Never overwrite or force-push the production branch.

PHASE 1 — DESIGN FOUNDATION

Implement only:

1. Refine global design tokens in globals.css.
2. Improve shared typography hierarchy.
3. Establish consistent responsive container alignment.
4. Refine SectionHeading and shared spacing.
5. Create a reusable accessible BrowserFrame component.
6. Define subtle contextual accent tokens for the three projects.
7. Fix unsupported animate-in classes without adding unnecessary dependencies.
8. Add prefers-reduced-motion support.
9. Preserve dark and light theme compatibility.

IMPORTANT:

- Do not redesign individual homepage sections yet.
- Do not modify project descriptions or factual content.
- Do not change project image mappings yet.
- Do not remove or replace existing screenshots.
- Do not modify any confidential TK Custom information.
- Do not use Enterprise-grade claims or fake metrics.
- Do not add unnecessary dependencies.
- Keep existing routes and interactions functional.

VERIFICATION:

- Run TypeScript checks.
- Run lint.
- Run production build.
- Inspect the shared components at desktop, tablet, and mobile widths.
- Report every modified file and explain the changes.
- Do not deploy automatically.

Stop after Phase 1.
