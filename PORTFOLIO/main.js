/* ============================================================
   main.js — Portfolio Interactions & Project Detail Renderer
   ============================================================ */

/* ---------- NAV ---------- */
function toggleMenu() {
  document.querySelector('.nav-links').classList.toggle('open');
}

// Shrink nav on scroll
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.nav');
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

// Close mobile menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('.nav-links').classList.remove('open');
  });
});

/* ---------- SMOOTH ACTIVE NAV HIGHLIGHT ---------- */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const observerOpts = { rootMargin: '-40% 0px -55% 0px' };
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(l => l.classList.remove('active'));
      const link = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
      if (link) link.classList.add('active');
    }
  });
}, observerOpts);
sections.forEach(s => sectionObserver.observe(s));

/* ---------- SCROLL REVEAL ---------- */
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => revealObserver.observe(el));

/* ---------- PROJECT FILTER TABS ---------- */
const tabs = document.querySelectorAll('.tab');
const cards = document.querySelectorAll('.project-card');

if (tabs.length) {
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.dataset.filter;

      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        if (match) {
          card.classList.remove('hidden');
          card.classList.add('visible-card');
        } else {
          card.classList.add('hidden');
          card.classList.remove('visible-card');
        }
      });
    });
  });
}

/* ---------- PROJECT DETAIL PAGE ---------- */
if (document.body.classList.contains('project-page') && typeof PROJECTS !== 'undefined') {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const project = PROJECTS.find(p => p.id === id);

  if (project) {
    document.title = `${project.title} — Portfolio`;

    // Category
    document.getElementById('proj-category').textContent = project.categoryLabel;

    // Title & Subtitle
    document.getElementById('proj-title').textContent = project.title;
    document.getElementById('proj-subtitle').textContent = project.subtitle;

    // Meta
    const metaEl = document.getElementById('proj-meta');
    const techStr = project.tech.join(' · ');
    metaEl.innerHTML = `
      <span class="meta-item"><strong>Year</strong>${project.year}</span>
      <span class="meta-sep">|</span>
      <span class="meta-item"><strong>Role</strong>${project.role}</span>
      <span class="meta-sep">|</span>
      <span class="meta-item"><strong>Stack</strong>${techStr}</span>
    `;

    // Hero Image
    const heroImg = document.getElementById('proj-hero');
    if (project.heroImage) {
      heroImg.src = project.heroImage;
      heroImg.alt = project.title;
    } else {
      document.getElementById('proj-hero-wrap').classList.add('img-error');
    }

    // Overview
    document.getElementById('proj-overview').innerHTML = project.overview.replace(/\n/g, '<br/>');

    // Features
    const featureList = document.getElementById('proj-features');
    featureList.innerHTML = project.features.map(f => `<li>${f}</li>`).join('');

    // Gallery
    const gallery = document.getElementById('proj-gallery');
    if (project.gallery && project.gallery.length) {
      gallery.innerHTML = project.gallery.map((src, i) => `
        <div class="gallery-item" onclick="openLightbox('${src}', '${project.title} — image ${i + 1}')">
          <img src="${src}" alt="${project.title} screenshot ${i + 1}"
               onerror="this.parentElement.classList.add('img-error-item')"/>
          <div class="gallery-placeholder"><span>Gallery Image ${i + 1}</span></div>
          <div class="gallery-overlay"><span>View</span></div>
        </div>
      `).join('');
    } else {
      gallery.innerHTML = '<p class="empty-note">No gallery images added yet.</p>';
    }

    // Links
    const linksEl = document.getElementById('proj-links');
    if (project.links && project.links.length) {
      linksEl.innerHTML = project.links.map(l =>
        `<a href="${l.url}" target="_blank" rel="noopener" class="btn-primary">${l.label}</a>`
      ).join('');
    } else {
      document.getElementById('proj-links-section').style.display = 'none';
    }

    // Prev / Next navigation
    const idx = PROJECTS.findIndex(p => p.id === id);
    const prev = PROJECTS[idx - 1];
    const next = PROJECTS[idx + 1];
    const navEl = document.getElementById('proj-nav');
    navEl.innerHTML = `
      ${prev ? `<a href="project.html?id=${prev.id}" class="proj-nav-link prev">← ${prev.title}</a>` : '<span></span>'}
      ${next ? `<a href="project.html?id=${next.id}" class="proj-nav-link next">${next.title} →</a>` : '<span></span>'}
    `;

    // Trigger reveals after content is set
    setTimeout(() => {
      document.querySelectorAll('.reveal').forEach(el => {
        revealObserver.observe(el);
      });
    }, 100);

  } else {
    // Project not found
    document.getElementById('projectDetail').innerHTML = `
      <div class="container" style="padding-top:8rem;text-align:center">
        <h1>Project not found</h1>
        <p>The project you're looking for doesn't exist.</p>
        <a href="index.html#projects" class="btn-primary" style="margin-top:2rem;display:inline-block">← Back to Projects</a>
      </div>
    `;
  }
}

/* ---------- LIGHTBOX ---------- */
function openLightbox(src, alt) {
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.innerHTML = `
    <div class="lightbox-backdrop"></div>
    <div class="lightbox-content">
      <button class="lightbox-close" onclick="this.closest('.lightbox').remove()">✕</button>
      <img src="${src}" alt="${alt}"/>
    </div>
  `;
  lb.querySelector('.lightbox-backdrop').addEventListener('click', () => lb.remove());
  document.body.appendChild(lb);
  requestAnimationFrame(() => lb.classList.add('open'));
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') document.querySelector('.lightbox')?.remove();
});

/* ---------- PAGE ENTRANCE ---------- */
document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('loaded');
});
