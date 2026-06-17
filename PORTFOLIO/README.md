# Portfolio Website — Setup Guide

## File Structure
```
portfolio/
├── index.html          ← Main page (hero, about, projects, contact)
├── project.html        ← Project detail page (auto-populated from data)
├── style.css           ← All styles
├── main.js             ← Interactions, filtering, lightbox, page logic
├── projects-data.js    ← ★ ADD YOUR PROJECTS HERE ★
└── assets/
    ├── logo.png        ← Your logo (clickable → goes to index.html)
    ├── photo.jpg       ← Your profile photo (shown in hero section)
    └── projects/
        ├── project-1-thumb.jpg   ← Card thumbnail (16:9 recommended)
        ├── project-1-hero.jpg    ← Detail page hero (wide banner)
        ├── project-1-a.jpg       ← Gallery images
        └── ...
```

## How to Add Your Content

### 1. Add your logo & photo
- Place your logo at `assets/logo.png`
- Place your photo at `assets/photo.jpg`

### 2. Edit your info in `index.html`
- Change "Your Name" in the hero section
- Update the hero role and bio
- Update contact email and social links
- Update the footer copyright name

### 3. Add projects in `projects-data.js`
Each project needs:
- `id` — must match the `href` in the card (e.g. `"project-1"`)
- `category` — `"web-app"`, `"api"`, or `"ui-ux"`
- `title`, `subtitle`, `year`, `role`, `tech[]`
- `overview` — full description text
- `features[]` — list of key features
- `heroImage` — path to hero banner image
- `gallery[]` — array of documentary/screenshot image paths
- `links[]` — live demo / repo links

### 4. Add project cards in `index.html`
Copy the template card block in the `#projectGrid` section and fill in:
- `data-category` — `"web-app"`, `"api"`, or `"ui-ux"`
- `href="project.html?id=YOUR_ID"` — must match the `id` in projects-data.js
- Image `src`
- Title and description

## Running Locally
Just open `index.html` in your browser — no build step required!
For best results with image loading, serve via a local server:
```
npx serve .
# or
python -m http.server 8080
```
