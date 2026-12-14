# margashome.github.io

Personal website and technical blog of **Ioannis (Giannis) Margaritis** — Head of Development & Solution Architect in Athens, Greece.

Hosted directly on GitHub Pages with zero build step (plain HTML5, modern CSS, and vanilla JS).

## Structure

- `index.html` — Personal landing page, background, career timeline, technical stack, certifications, and latest blog preview.
- `blog/index.html` — Blog archive with live tag filtering and search.
- `blog/german-b1-daily-ai-study-system.html` — Blog entry (*From Rusty A1 to German B1 in 12 Months: Building a Daily AI-Powered Study System*).
- `blog/reviving-decade-old-motorola-phones.html` — Blog entry (*Breathing New Life Into Decade-Old Motorola Phones: From Drawer Junk to Custom iPod & De-Googled LineageOS*).
- `blog/tello-pilot-ps5-dualsense.html` — Blog entry (*Building My Own DJI Tello Android Flight App — And Flying It with a PS5 DualSense Controller*).
- `js/posts.js` — Central blog post metadata registry powering the homepage preview, nav counter badge, and blog archive.
- `css/main.css` — Shared design tokens (Light & Night Canopy dark themes) and responsive layout.
- `pics/` — Personal Greek mountain forest panoramic photographs (`hunting1.jpg`, `hunting2.jpg`, `hunting3.jpg`).
- `404.html` — Custom GitHub Pages 404 page.

## Adding a New Blog Entry

1. Duplicate `blog/tello-pilot-ps5-dualsense.html` to `blog/<your-post-slug>.html` and replace the title, metadata, headings, and article prose.
2. Add a new entry at the top of `window.BLOG_POSTS` in `js/posts.js`.
3. Push to GitHub — the homepage featured post card, blog count badge, and `/blog/` archive update automatically.
