document.documentElement.classList.add('js');

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('open', !open);
  });
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('open');
    });
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      toggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('open');
      toggle.focus();
    }
  });
}

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
}

document.querySelectorAll('[data-filter]').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    document.querySelectorAll('.publication').forEach((item) => {
      item.hidden = filter !== 'all' && item.dataset.type !== filter;
    });
  });
});

const publicationSearch = document.querySelector('#publication-search');
const publicationType = document.querySelector('#publication-type');
const publicationYear = document.querySelector('#publication-year');
const publicationEntries = [...document.querySelectorAll('[data-publication]')];
const publicationEmpty = document.querySelector('#publication-empty');

function filterPublications() {
  if (!publicationSearch || !publicationType || !publicationYear) return;
  const query = publicationSearch.value.trim().toLowerCase();
  let visible = 0;
  publicationEntries.forEach((entry) => {
    const matchesQuery = !query || entry.dataset.search.includes(query);
    const matchesType = publicationType.value === 'all' || entry.dataset.type === publicationType.value;
    const matchesYear = publicationYear.value === 'all' || entry.dataset.year === publicationYear.value;
    const show = matchesQuery && matchesType && matchesYear;
    entry.hidden = !show;
    if (show) visible += 1;
  });
  if (publicationEmpty) publicationEmpty.hidden = visible !== 0;
}

if (publicationSearch) publicationSearch.addEventListener('input', filterPublications);
if (publicationType) publicationType.addEventListener('change', filterPublications);
if (publicationYear) publicationYear.addEventListener('change', filterPublications);

const listCitationDialog = document.querySelector('[data-list-citation-dialog]');
const listCitationText = listCitationDialog ? listCitationDialog.querySelector('[data-list-citation-text]') : null;
const listCitationClose = listCitationDialog ? listCitationDialog.querySelector('[data-list-citation-close]') : null;
const listCitationCopy = listCitationDialog ? listCitationDialog.querySelector('[data-list-citation-copy]') : null;
const listCitationDownload = listCitationDialog ? listCitationDialog.querySelector('[data-list-citation-download]') : null;
const listCitationStatus = listCitationDialog ? listCitationDialog.querySelector('[data-list-citation-status]') : null;

function openCitationDialog(dialog) {
  if (typeof dialog.showModal === 'function') {
    dialog.showModal();
  } else {
    dialog.setAttribute('open', '');
    dialog.classList.add('is-fallback-open');
    document.body.classList.add('citation-modal-open');
  }
}

function closeCitationDialog(dialog) {
  if (!dialog) return;
  if (typeof dialog.close === 'function') dialog.close();
  else dialog.removeAttribute('open');
  dialog.classList.remove('is-fallback-open');
  document.body.classList.remove('citation-modal-open');
}

document.querySelectorAll('[data-cite-button]').forEach((button) => {
  button.addEventListener('click', () => {
    if (!listCitationDialog || !listCitationText || !listCitationDownload || !listCitationCopy || !listCitationStatus) return;
    const citationCopy = button.closest('.citation-copy');
    const template = citationCopy ? citationCopy.querySelector('[data-citation-template]') : null;
    if (!template) return;
    listCitationText.textContent = template.content.textContent.trim();
    listCitationDownload.href = button.dataset.citeUrl;
    listCitationStatus.textContent = '';
    listCitationCopy.textContent = 'Copy';
    openCitationDialog(listCitationDialog);
  });
});

if (listCitationClose) listCitationClose.addEventListener('click', () => closeCitationDialog(listCitationDialog));
if (listCitationDialog) listCitationDialog.addEventListener('click', (event) => {
  if (event.target === listCitationDialog) closeCitationDialog(listCitationDialog);
});
if (listCitationCopy) listCitationCopy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(listCitationText.textContent);
    listCitationCopy.textContent = 'Copied';
    listCitationStatus.textContent = 'Copied to clipboard';
    window.setTimeout(() => {
      listCitationCopy.textContent = 'Copy';
      listCitationStatus.textContent = '';
    }, 1800);
  } catch (_) {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(listCitationText);
    selection.removeAllRanges();
    selection.addRange(range);
    listCitationStatus.textContent = 'BibTeX selected — press Ctrl/Cmd+C';
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && listCitationDialog && listCitationDialog.hasAttribute('open')) {
    closeCitationDialog(listCitationDialog);
  }
});

// Event carousel: show one event at a time.
const eventCarousel = document.querySelector('[data-gallery-carousel]');
if (eventCarousel) {
  const slides = [...eventCarousel.querySelectorAll('[data-gallery-event]')];
  const status = eventCarousel.querySelector('[data-event-status]');
  let current = 0;
  const showEvent = (index) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== current; });
    status.textContent = `${current + 1} / ${slides.length}`;
  };
  eventCarousel.querySelector('[data-event-prev]').addEventListener('click', () => showEvent(current - 1));
  eventCarousel.querySelector('[data-event-next]').addEventListener('click', () => showEvent(current + 1));
  eventCarousel.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      if (event.target.closest('[data-gallery-photo]')) eventCarousel.focus();
      showEvent(current + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  let touchStart = null;
  eventCarousel.addEventListener('touchstart', (event) => {
    touchStart = event.changedTouches[0].clientX;
  }, { passive: true });
  eventCarousel.addEventListener('touchend', (event) => {
    if (touchStart === null) return;
    const distance = event.changedTouches[0].clientX - touchStart;
    if (Math.abs(distance) > 60) showEvent(current + (distance < 0 ? 1 : -1));
    touchStart = null;
  }, { passive: true });
  const gallery = document.querySelector('[data-gallery-dialog]');
  if (gallery && typeof gallery.showModal === 'function') {
    setupPhotoViewer(gallery, slides, showEvent);
  }
}

// Browse all photos in carousel order, including across event boundaries.
function setupPhotoViewer(gallery, slides, showEvent) {
  const image = gallery.querySelector('[data-gallery-image]');
  const caption = gallery.querySelector('[data-gallery-caption]');
  const status = gallery.querySelector('[data-gallery-status]');
  const previous = gallery.querySelector('[data-gallery-prev]');
  const next = gallery.querySelector('[data-gallery-next]');
  const photos = slides.flatMap(slide => [...slide.querySelectorAll('[data-gallery-photo]')]);
  const title = gallery.querySelector('[data-gallery-event-title]');
  previous.disabled = next.disabled = photos.length < 2;
  let current = 0;
  const show = (index) => {
    current = (index + photos.length) % photos.length;
    const photo = photos[current];
    const group = photo.closest('[data-gallery-event]');
    if (group.hidden) showEvent(slides.indexOf(group));
    title.textContent = group.dataset.galleryEvent;
    image.src = photo.href;
    image.alt = photo.querySelector('img').alt;
    caption.textContent = photo.closest('figure').querySelector('figcaption').textContent;
    status.textContent = `${current + 1} / ${photos.length}`;
  };
  photos.forEach((photo, index) => {
    photo.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      show(index);
      gallery.showModal();
      document.body.classList.add('gallery-modal-open');
    });
  });
  previous.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));
  gallery.querySelector('[data-gallery-close]').addEventListener('click', () => gallery.close());
  gallery.addEventListener('click', (event) => {
    if (event.target === gallery) gallery.close();
  });
  gallery.addEventListener('close', () => {
    document.body.classList.remove('gallery-modal-open');
    photos[current].focus();
  });
  gallery.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  let touchStart = null;
  gallery.addEventListener('touchstart', (event) => { touchStart = event.changedTouches[0].clientX; }, { passive: true });
  gallery.addEventListener('touchend', (event) => {
    if (touchStart === null) return;
    const distance = event.changedTouches[0].clientX - touchStart;
    if (Math.abs(distance) > 60) show(current + (distance < 0 ? 1 : -1));
    touchStart = null;
  }, { passive: true });
}

// Shareable links for major sections only; smaller subheadings remain plain text.
(() => {
  const slugify = (text) => text.normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section';
  document.querySelectorAll('main h2, main h1[data-section-link]').forEach((heading) => {
    if (heading.closest('a, dialog, [hidden]') || heading.querySelector('a')) return;
    const label = heading.textContent.trim();
    const section = heading.closest('section[id], article[id]');
    const useSection = !heading.id && section && section.querySelector('h2, h3, h4') === heading;
    let target = useSection ? section.id : heading.id;
    if (!target) {
      const base = slugify(label);
      target = base;
      let suffix = 2;
      while (document.getElementById(target)) target = `${base}-${suffix++}`;
      heading.id = target;
    }
    const link = document.createElement('a');
    link.className = 'heading-permalink';
    link.href = `#${target}`;
    while (heading.firstChild) link.appendChild(heading.firstChild);
    link.setAttribute('aria-label', `Link to ${label}`);
    link.title = 'Link to this section';
    heading.classList.add('has-permalink');
    heading.appendChild(link);
  });
  // Resolve headings created above when loading a shared URL directly.
  if (location.hash) {
    try {
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target) requestAnimationFrame(() => target.scrollIntoView());
    } catch (_) { /* Ignore malformed fragments. */ }
  }
})();
