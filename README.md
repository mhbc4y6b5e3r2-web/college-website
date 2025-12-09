# Student Colleges — Beginner Project

Author: Muhammad Hassaan

This is a simple, beginner-friendly static website that lists colleges with short information. It includes a subtle animation, search, and a city filter.

Files:

- `index.html` — main page
- `styles.css` — styles and animation
- `script.js` — data loading and interactive features
- `colleges.json` — sample colleges data

Run locally:

1) Open `index.html` directly in a browser (easy, but some browsers block JSON fetches when opened via `file://`).

2) Recommended: run a simple HTTP server to avoid CORS/file restrictions:
```bash
cd "/media/anonymousp/New Volume/github-1-projet"
python3 -m http.server 8000
# then open: http://localhost:8000
```

Suggestions to extend:
- Add more colleges to `colleges.json`.
- Create a detail page or modal for each college.
- Convert to React/Vue to learn a modern framework.

If you want, I can add images, more animations, or convert this to a small React app next.
