# hippidy.ai (Lightweight ATS Scaffold)

Minimal Next.js (App Router) + Tailwind scaffold that focuses on a clean LinkedIn-adjacent theme and a plausible dashboard for a 1–6 person team. Uses design tokens via CSS variables and ships with sample data.

Brand: hippidy.ai — simple.smart.hiring

## Run

1. npm install
2. npm run dev

## Structure

- app/(dashboard)/layout.tsx – shell with sidebar + topbar
- app/(dashboard)/page.tsx – main dashboard content
- components/ats/* – ATS components
- lib/sample-data.ts – data to render the UI
- styles/theme.css – design tokens

## Notes

- Replace sample data with real API calls later (TODO markers inline).
- Tailwind colors are wired to CSS variables for easy theming and dark mode.


