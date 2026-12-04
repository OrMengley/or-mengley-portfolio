
Use the portfolio-design workspace skill.

Read:
- .agents/skills/portfolio-design/SKILL.md
- .agents/skills/portfolio-design/references/kouprey-design-reference.md
- The completed Design Audit Report
- Phase 1 implementation
- Phase 2 implementation

TASK:
Implement Phase 3 — Individual Project Case Study Redesign.

DESIGN DIRECTION:
Executive Systems Editorial
Architectural Software Precision × Editorial Agency Confidence.

IMPORTANT:
Continue working on the existing branch:
feature/portfolio-redesign-v2

Do not reset, discard, or overwrite existing Phase 1 and Phase 2 work.

==================================================
1. CASE STUDY HERO REDESIGN
==================================================

Redesign these three existing routes:

- /projects/tk-custom-admin
- /projects/school-attendance
- /projects/car-accessories-pos

Each case study should have:

- Project category / eyebrow
- Clear project title
- Concise factual overview
- My Role
- Project Technologies
- Contextual project accent color
- A large real project screenshot inside BrowserFrame
- Clear navigation back to all projects

Use consistent structure across the three projects.

However, preserve each project's unique identity.

==================================================
2. PROJECT STORYTELLING
==================================================

Organize case study content into a clear reading flow:

1. Project Overview
2. Project Context
3. My Role & Team
4. Challenges / Requirements
5. Key Features
6. System Workflow
7. Technical Implementation
8. Screenshots & Gallery
9. What I Learned / Project Takeaways

Only use existing factual project information.

If the original case study does not contain enough verified information for a section, do not invent it.

Do not create fake metrics, performance improvements, team results, or business outcomes.

==================================================
3. TK CUSTOM ADMIN
==================================================

Project:
Computer Shop Management and POS System.

My Role:
Frontend Developer.

Team:
4 developers — 2 frontend and 2 backend developers.

Frontend:
Vue 3.

Integration:
Golang REST API.

Show relevant real screenshots for:
- Sales / POS
- Inventory
- Purchase
- Stock Transfer
- Product Management
- Reports where sanitized screenshots are available

IMPORTANT PRIVACY RULES:

- Never recreate Profit & Loss financial screenshots.
- Never expose confidential financial data.
- Never invent replacement screenshots.
- Keep Profit & Loss as a text feature description only.
- Do not claim that I developed the Go backend.
- Do not claim real-time functionality without evidence.
- Do not claim physical barcode scanner integration unless verified.

Use Indigo contextual accents.

==================================================
4. SCHOOL ATTENDANCE
==================================================

Frontend:
React, TypeScript, Vite.

Backend integration:
Golang REST API.

Database:
MongoDB.

Authentication:
JWT.

Project areas:
- School Management
- Department
- Grade
- Term
- Classroom
- Student
- Teacher
- Parent
- Enrollment
- Attendance Records

My Role:
Frontend Developer.

Backend responsibilities must remain clearly separated from my frontend contribution.

Use Emerald contextual accents.

Only use actual sanitized screenshots.

Remove unsupported claims such as:
- Real-time logging
- High-performance endpoints
- Enterprise-grade architecture

Do not invent additional capabilities.

==================================================
5. CAR ACCESSORIES POS
==================================================

Frontend:
Next.js.

Data:
Firebase Firestore.

Authentication:
Firebase Authentication.

Image Hosting:
Cloudinary.

Show the existing real screenshots:
- Login
- Product Management
- Product Create/Edit
- Stock Management
- POS / Sale Interface
- Sales Records
- Product Image Upload

Important:
- Do not create a custom REST API architecture.
- Do not claim real-time functionality unless verified.
- Do not claim advanced Cloudinary optimization unless configured.
- Do not claim password-change functionality as completed.
- Keep the internal business application context accurate.

Use Amber contextual accents.

==================================================
6. SCREENSHOT GALLERY
==================================================

Redesign the gallery for each case study.

Requirements:

- Use actual project screenshot assets.
- Verify image paths before implementation.
- Use Next.js Image where appropriate.
- Preserve aspect ratios.
- Use readable captions and meaningful alt text.
- Use responsive gallery layouts.
- Use BrowserFrame where appropriate.
- Provide an accessible image lightbox.

LIGHTBOX ACCESSIBILITY:

- Keyboard accessible.
- ESC closes the lightbox.
- Arrow Left / Arrow Right navigates images.
- Visible close button.
- Correct dialog semantics.
- Manage keyboard focus.
- Restore focus after closing.
- Support prefers-reduced-motion.

Never display confidential information.

Do not generate fake screenshots.

==================================================
7. CASE STUDY NAVIGATION
==================================================

Add consistent navigation between the three projects.

Include:
- Back to Projects
- Previous Project
- Next Project
- Related Projects

Keep all routes valid.

Avoid circular or broken navigation links.

==================================================
8. RESPONSIVE & VISUAL DESIGN
==================================================

Test:

- Mobile: 375px
- Tablet: 768px
- Desktop: 1440px

Verify:
- Hero composition
- BrowserFrame scaling
- Screenshot gallery
- Typography
- Tables and feature lists
- Lightbox dimensions
- Navigation
- Text readability

Support:
- Light Mode
- Dark Mode
- Reduced Motion

==================================================
9. SEO
==================================================

Ensure each case study has appropriate:

- Page title
- Meta description
- Open Graph metadata where supported

Keep project descriptions factual.

==================================================
10. VERIFICATION
==================================================

Run:

- npx tsc --noEmit
- npm run lint
- npm run build

Check all three routes manually.

Report:
1. Files modified
2. Screenshots used
3. Gallery and lightbox behavior
4. Responsive verification
5. Accessibility improvements
6. Build results
7. Remaining warnings

IMPORTANT:
Do not redesign the homepage again.
Do not modify unrelated components.
Do not deploy automatically.

STOP after Phase 3.
