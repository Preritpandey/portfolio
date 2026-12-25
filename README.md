# Prerit Pandey — Personal Portfolio

A responsive, multi-page personal portfolio built with Next.js App Router, React, TypeScript, and custom CSS. No backend or database is required.

## Pages
- `/` — Home and selected work
- `/about` — Profile and education
- `/projects` — HopeLink and Loan Management System
- `/experience` — NMB Bank and Plaza Sales experience
- `/skills` — Technical skills
- `/contact` — Email, phone, LinkedIn, and GitHub

## Run locally

1. Install Node.js 18.18+ (Node.js 20 LTS recommended).
2. Extract this ZIP and open a terminal in the project folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open http://localhost:3000

## Production build

```bash
npm run build
npm start
```

## Personal details included
- Prerit Pandey — Kathmandu, Nepal
- +977 9749758427
- pandeyprerit45@gmail.com
- LinkedIn: https://www.linkedin.com/in/preritpandey/
- GitHub: https://github.com/Preritpandey

## CV download
The navigation includes a download link to `/Prerit-Pandey-CV.pdf`. Place your final CV PDF in the `public` folder with that exact filename to enable the download. The site works without it; remove or update the link if you do not want a CV download.

## Content accuracy note
The site reflects the CV content supplied in the conversation. Review the responsibility bullets for both roles to ensure they accurately describe your actual duties before publishing. The dates currently reflect the CV: NMB Bank (July 2026–Present) and Plaza Sales (July 2025–October 2026).

## Dark mode / light mode
The header includes a theme switch. The selected theme is saved in the browser's local storage and restored on the next visit. On a first visit, the site follows the visitor's system color preference.

## CV preview and download
Use the **View CV** item in the navigation to open `/cv`. The page displays an embedded preview of `public/Prerit-Pandey-CV.pdf`; the download button appears beneath the preview. Replace that PDF with your latest CV when you update it, keeping the same filename.
