# Portfolio Development Context & Instructions

## Project Goal
Create a modern, sleek, minimalist portfolio website configured entirely via a JSON file. The styling should be professional, akin to senior engineer portfolios, utilizing a beige color palette.

## Design Plan
- **Vibe:** Minimalist, typography-focused, clean lines, and ample whitespace.
- **Color Palette:**
  - Background: Soft Beige (e.g., `#F9F6F0` or `#F4F1EA`)
  - Text: Dark Charcoal/Off-Black (e.g., `#1C1C1C`) for high contrast and readability.
  - Accents: Muted tones (like a soft sage green or taupe) for subtle highlights or hover states.
- **Typography:** Clean Sans-serif (like Inter or Geist) for the body, potentially a classy Serif (like Playfair Display or equivalent) for headings to give it a sophisticated, editorial feel.
- **Layout:** 
  1. **Hero / Intro:** Brief, impactful statement.
  2. **Experience:** Minimal list focusing on impact and role.
  3. **Projects:** Clean grid or detailed list view with links.
  4. **Contact:** Simple links to GitHub, LinkedIn, Email,/Resume.

## Architecture & Code Flow
- **Tech Stack:** React.js (via Vite) + Tailwind CSS. Ideal for fast performance, easy component management, and modern styling.
- **Data Source:** `data/config.json`. The entire site's content will be driven by this file so you never have to touch the UI code to update your portfolio.
- **Data Schema:**
  - `personal`: Name, title, short bio, social links.
  - `experience`: Array containing company, role, duration, description/bullets.
  - `projects`: Array containing project name, brief description, tech stack, and links (live/github).
- **Flow:** The React application will import the JSON file and pass the structured data down to modular UI components (`Hero`, `ExperienceSection`, `ProjectList`).

## Execution Plan
1. **Phase 1: Project Setup**
   - Initialize the React app (using Vite) with Tailwind CSS in the repository.
   - Clean up default boilerplate.
2. **Phase 2: Data Architecture**
   - Create `data/config.json` with placeholder data based on the schema.
3. **Phase 3: Theming & Base Styles**
   - Configure Tailwind with the beige color palette and custom fonts.
   - Set up the global layout and background.
4. **Phase 4: Component Building**
   - Build UI components and wire them up to the JSON data.
5. **Phase 5: Polish & Refinement**
   - Add responsive design for mobile.
   - Add subtle, professional animations (e.g., fade-in on scroll).

## Important Context (Append over time)
- **2026-08-22**: Initial planning phase completed. Decided on React.js (Vite) + Tailwind CSS stack with a `#F9F6F0` beige aesthetic.
