## Purpose

This project is a clean, minimal, conversion-focused personal portfolio site for **Pete McPherson**.  
Every change should support at least one of these goals:

1. Educate visitors about who Pete is and what he has done.
2. Get visitors to subscribe to the weekly newsletter.

Do not add new features or complexity that do not clearly serve these goals.

## Tech Stack

- **Framework**: Next.js (App Router, `app/` directory)
- **Styling**: Tailwind CSS
- **Language**: JavaScript only (no TypeScript)
- **Rendering**: Static pages (no server-side rendering or dynamic routes)
- **Backend**: None (no APIs, no auth, no database, no CMS)
- **Deployment target**: Vercel (free plan friendly)

Avoid adding:

- API routes
- Authentication
- Server logic or server components with side effects
- Third-party UI libraries or extra CSS frameworks

## Design System

- **Overall style**: clean, minimal, bold, high contrast, timeless.
- **Colors**:
  - Background: white `#ffffff`
  - Text: black `#000000`
  - Accent: violent red `#ff1033` (configured as `accent` in Tailwind)
- **Accent usage (red)**:
  - Primary buttons
  - Important hover states on links
  - Newsletter CTAs and key highlights
  - Do not overuse; reserve for primary actions and emphasis.
- **Avoid**:
  - Gradients
  - Shadows
  - Glassmorphism
  - Heavy animations (keep any transitions very subtle)

## Typography

- Include this exact font link in the layout head (already in `app/layout.js`):

  ```html
  <link href="https://api.fontshare.com/v2/css?f[]=switzer@400&f[]=khand@700&display=swap" rel="stylesheet">
  ```

- **Headings**:
  - Font: `"Khand", sans-serif`
  - Use uppercase or strong presence.
  - Use the `.heading` utility class defined in `app/globals.css`.
- **Body text**:
  - Font: `"Switzer", sans-serif`
  - Set as the default body font in `globals.css`.
- Maintain strong typographic hierarchy:
  - Large, bold hero heading on the home page.
  - Clear section titles and generous spacing between sections.

## Layout & Components

- Global layout lives in `app/layout.js`:
  - Renders `Navbar` at the top, `Footer` at the bottom, and `children` in `<main>`.
- Use and preserve these reusable components:
  - `Navbar`:
    - Left: name/logo “Pete McPherson”.
    - Right: links to `About`, `Projects`, `Experience`, `Contact`.
    - Minimal, horizontal, clean.
  - `Footer`:
    - Name, copyright.
    - Newsletter CTA with short copy and `NewsletterForm`.
  - `Section`:
    - Standard wrapper for sections with consistent padding and optional eyebrow/title.
    - Use it to keep vertical rhythm consistent across pages.
  - `NewsletterForm`:
    - Email-only capture form used across pages.
    - `action="#"`, `method="post"` only; do not connect to real services unless explicitly requested.
    - Fields:
      - Email input (required, `type="email"`).
      - Red submit button with uppercase label.
    - Maintain accessible labeling (sr-only label is already in place).

## Pages & Content Structure

All pages are in `app/` using the App Router and share the same navigation, footer, and styling.

- `/` **Home (most important page)**:
  - Hero section:
    - Large Khand heading with a concise, strong statement.
    - Short supporting paragraph.
    - Primary red CTA button linking to the newsletter section.
    - Optional secondary button (e.g., link to Projects).
  - Credibility section:
    - Three concise credibility blocks (headline + short body).
  - Featured projects:
    - 2–3 project cards with title, short description, and link to `/projects`.
  - Newsletter section:
    - Strong headline, persuasive copy, `NewsletterForm`.
  - Final CTA:
    - Bold closing line plus another `NewsletterForm`.

- `/about`:
  - Large headline (“About Pete”).
  - Personal story section with realistic, human copy (no lorem ipsum).
  - Short timeline or milestone section.
  - Newsletter CTA at the bottom using `NewsletterForm`.

- `/projects`:
  - Intro text describing the nature of Pete’s projects.
  - Grid of 6 project cards:
    - Title, short description, “Learn more” placeholder link.
  - Newsletter CTA section at the bottom.

- `/experience`:
  - Intro text describing experience theme.
  - Vertical timeline layout:
    - 4–6 entries with role, company, period, short description.
  - Newsletter CTA section at the bottom.

- `/contact`:
  - Short text inviting contact.
  - Plain email link (placeholder address).
  - Simple contact form:
    - Name, Email, Message, red submit button.
  - No newsletter CTA required here, unless explicitly requested in the future.

When editing content:

- Use realistic, clear sentences (no dummy lorem ipsum).
- Keep copy concise and concrete; avoid vague marketing language.

## Responsiveness & Accessibility

- All layouts must:
  - Stack vertically on smaller screens.
  - Use simple grids/flexbox for multi-column layouts on larger screens.
  - Preserve readable font sizes and adequate line height on mobile.
- Accessibility:
  - Keep using semantic elements (`header`, `main`, `footer`, `section`, `article`).
  - Ensure all form inputs have labels (visible or `sr-only`).
  - Use descriptive link text (e.g., “View project details”, “Learn more”).
  - Maintain sufficient contrast (black/white/red palette already ensures this).

## Code Style & Constraints

- Use **JavaScript** only; do not add TypeScript or `.ts/.tsx` files.
- Use **Tailwind CSS** utility classes for styling; do not introduce other CSS frameworks.
- Prefer small, focused components and avoid over-engineering.
- No unnecessary comments; only include comments when intent is non-obvious.
- Keep HTML semantic and minimal.

## Running & Deploying

- Local development:
  - `npm install`
  - `npm run dev` (open `http://localhost:3000`)
- Production build:
  - `npm run build`
  - `npm start`
- Vercel deployment:
  - Use default Next.js settings; build command `npm run build`.
  - Suitable for the Vercel free plan.

## When Making Future Changes

- Ask: “Does this change directly help explain who Pete is or increase newsletter signups?”
  - If not, reconsider or keep it extremely minimal.
- Preserve the existing design language:
  - White/black/red palette.
  - Khand headings with uppercase, Switzer body text.
  - No gradients, no shadows, no heavy animation.
- Prefer improving copy clarity, hierarchy, and CTAs over adding new visual features.

