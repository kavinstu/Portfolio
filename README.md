# Kavinkumar E D — Portfolio (frontend-only)

A single-page React + Vite portfolio with a built-in admin panel for editing
every section (profile, skills, projects, hackathons, education). This build
has **no backend** — all content and the admin login live entirely in the
browser via `localStorage`. Nothing is sent over the network.

## Stack

- React 19 + Vite
- React Router
- Tailwind CSS
- Framer Motion (animations)
- lucide-react (icons)

## Run it

```bash
npm install
npm run dev
```

Open the printed local URL. The public site loads at `/`.

## Admin panel

Go to `/admin/login`.

```
username: admin
password: admin123
```

From the dashboard you can edit your profile, skills, projects (including
uploading screenshots — stored as embedded images, no file server needed),
hackathons, education, and change the admin password. Changes save straight
to `localStorage` and appear on the public site immediately.

> Note: since this is a frontend-only build, admin credentials and content
> live in your browser only — they don't sync across devices/browsers, and
> clearing site data resets them back to the defaults in
> `src/data/defaultData.js`.

## Build for production

```bash
npm run build
npm run preview
```

Output goes to `dist/` — deploy it anywhere that serves static files
(Vercel, Netlify, GitHub Pages, etc.). No server process required.
