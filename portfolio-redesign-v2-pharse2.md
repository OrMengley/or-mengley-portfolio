
Use the portfolio-design workspace skill.

Read and follow:
- .agents/skills/portfolio-design/SKILL.md
- .agents/skills/portfolio-design/references/kouprey-design-reference.md
- The completed Portfolio Visual & UX Design Audit Report.
- The completed Phase 1 implementation.

TASK:
Implement Phase 2 — Homepage Redesign.

DESIGN DIRECTION:
Executive Systems Editorial
Architectural Software Precision × Editorial Agency Confidence.

The homepage should feel like a professional frontend developer portfolio with strong visual storytelling, intentional typography, generous whitespace, and high-quality project presentation.

Use the design tokens and shared components established in Phase 1.

==================================================
1. HERO SECTION
==================================================

Redesign the Hero section with:

- Strong editorial typography.
- Clear professional positioning.
- Improved spacing and composition.
- A distinctive visual element using actual project screenshots where appropriate.
- Clear primary and secondary calls to action.

Keep the identity:

Or Mengley

Frontend Developer |
React, Next.js & Firebase |
Business Application Specialist

Preserve factual descriptions.

Do not add fake metrics, awards, client logos, or testimonials.

==================================================
2. FEATURED PROJECTS
==================================================

Create a visually engaging project showcase for exactly three projects:

1. TK Custom Admin
2. School Attendance Management System
3. Car Accessories POS

Use a clean editorial layout rather than excessive nested cards.

For each project:

- Use actual existing project screenshots.
- Inspect existing screenshot assets before selecting thumbnails.
- Select representative screenshots that show the actual system interface.
- Avoid using login screenshots as primary thumbnails when better application screenshots exist.
- Use BrowserFrame where it improves presentation.
- Apply subtle contextual project accents:
  TK Custom: Indigo
  School Attendance: Emerald
  Car Accessories: Amber

Preserve correct project information:

TK Custom:
Vue 3 frontend, REST API integration.
Frontend Developer in a 4-person development team.
Do not claim Go backend ownership.

School Attendance:
React, TypeScript, Vite frontend.
Golang REST API integration, MongoDB, JWT.

Car Accessories POS:
Next.js, Firebase Firestore, Firebase Authentication, Cloudinary.
No custom REST API.

Each project must retain:
- Project name
- Project type
- My role
- Technology stack
- Key capabilities
- Full Case Study link
- Quick Summary interaction if already supported

Never recreate confidential financial screenshots.
Never expose client information.

==================================================
3. ABOUT SECTION
==================================================

Improve readability and visual storytelling.

Keep the original factual background:
- Started with Flutter and Firebase.
- Moved into React and TypeScript.
- Worked with Next.js and Firebase.
- Worked with Vue 3 and REST API integration.

Avoid exaggerated claims.

==================================================
4. TECH STACK
==================================================

Improve visual presentation of existing technology logos.

Primary:
React, TypeScript, Next.js, Firebase.

Additional:
Vue 3, Flutter, Tailwind CSS, REST APIs, Go API Integration, Cloudinary.

Use consistent sizing and alignment.

Do not add technologies that are not already verified.

==================================================
5. EXPERIENCE & DEVELOPMENT JOURNEY
==================================================

Improve visual hierarchy and timeline presentation.

Preserve:
COSMOS DIGITAL: January 2019 – November 2025.
Freelance Frontend Developer: January 2026 – Present.

Keep the role descriptions factual.

==================================================
6. CONTACT & FOOTER
==================================================

Preserve configured real contact details:
- Email
- GitHub
- LinkedIn
- Phone

Keep all existing working URLs.

==================================================
7. DESIGN & INTERACTION
==================================================

Use:
- Strong typography hierarchy.
- Consistent container widths.
- Generous whitespace.
- Subtle project-specific accent colors.
- Consistent border radius.
- Refined hover states.
- Restrained motion.
- Accessible interactions.

Support:
- Desktop
- Tablet
- Mobile
- Light mode
- Dark mode
- prefers-reduced-motion

Do not introduce unnecessary animations or dependencies.

==================================================
IMPORTANT RESTRICTIONS
==================================================

- Work only on the homepage and its directly related shared components.
- Do not redesign individual project case study pages yet.
- Do not change project routes.
- Do not delete existing screenshots.
- Do not invent project features or achievements.
- Do not copy Kouprey's exact design.
- Do not overwrite existing user work.
- Do not deploy automatically.

==================================================
VERIFICATION
==================================================

After implementation:

1. Run TypeScript checks.
2. Run ESLint.
3. Run production build.
4. Inspect homepage at 375px, 768px, and 1440px.
5. Verify light and dark modes.
6. Check all navigation and CTA links.
7. Verify actual screenshot mappings.
8. Report all modified files and remaining issues.

STOP after Phase 2.
Do not start Phase 3.
