import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  PROFILE,
  PROJECTS,
  UI_COPY,
  type Lang,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

type Theme = 'light' | 'dark';

const state: {
  lang: Lang;
  theme: Theme;
  category: 'all' | ProjectCategory;
  query: string;
  activeProject: ProjectItem | null;
  activePlateIndex: number;
  lastDialogTrigger: HTMLElement | null;
} = {
  lang: document.documentElement.getAttribute('data-lang') === 'id' ? 'id' : 'en',
  theme: document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light',
  category: 'all',
  query: '',
  activeProject: null,
  activePlateIndex: 0,
  lastDialogTrigger: null,
};

const announcer = document.getElementById('live-announcer');

function announce(message: string): void {
  if (!announcer) return;
  announcer.textContent = '';
  requestAnimationFrame(() => {
    announcer.textContent = message;
  });
}

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/* -------------------------------------------------------------------------- */
/* Theme Management (R-21, R-34)                                              */
/* -------------------------------------------------------------------------- */
function applyTheme(theme: Theme, shouldAnnounce = false): void {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  try {
    localStorage.setItem('mnf-theme', theme);
  } catch {
    // Ignore storage restriction
  }

  const copy = UI_COPY[state.lang];
  const isDark = theme === 'dark';

  document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(isDark));
    btn.setAttribute('aria-label', isDark ? copy.themeAriaLight : copy.themeAriaDark);
    const label = btn.querySelector<HTMLElement>('[data-theme-label]');
    if (label) {
      label.textContent = isDark ? copy.themeToLight : copy.themeToDark;
    }
  });

  if (shouldAnnounce) {
    announce(
      state.lang === 'id'
        ? isDark
          ? 'Mode gelap diaktifkan.'
          : 'Mode terang diaktifkan.'
        : isDark
          ? 'Dark theme enabled.'
          : 'Light theme enabled.'
    );
  }
}

/* -------------------------------------------------------------------------- */
/* Bilingual EN / ID Management                                               */
/* -------------------------------------------------------------------------- */
function applyLanguage(lang: Lang, shouldAnnounce = false): void {
  state.lang = lang;
  document.documentElement.setAttribute('data-lang', lang);
  document.documentElement.setAttribute('lang', lang);
  try {
    localStorage.setItem('mnf-lang', lang);
  } catch {
    // Ignore storage restriction
  }

  const copy = UI_COPY[lang];
  document.title = copy.siteTitle;

  const metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', copy.siteDescription);
  }

  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n') as keyof typeof UI_COPY.en | null;
    if (key && key in copy) {
      el.textContent = copy[key];
    }
  });

  document.querySelectorAll<HTMLElement>('[data-en][data-id]').forEach((el) => {
    const val = el.getAttribute(lang === 'id' ? 'data-id' : 'data-en');
    if (val !== null) {
      el.textContent = val;
    }
  });

  document.querySelectorAll<HTMLImageElement>('[data-alt-en][data-alt-id]').forEach((img) => {
    const alt = img.getAttribute(lang === 'id' ? 'data-alt-id' : 'data-alt-en');
    if (alt !== null) {
      img.setAttribute('alt', alt);
    }
  });

  document.querySelectorAll<HTMLInputElement>('[data-placeholder-en][data-placeholder-id]').forEach((input) => {
    const ph = input.getAttribute(lang === 'id' ? 'data-placeholder-id' : 'data-placeholder-en');
    if (ph !== null) {
      input.setAttribute('placeholder', ph);
    }
  });

  document.querySelectorAll<HTMLElement>('[data-aria-en][data-aria-id]').forEach((el) => {
    const label = el.getAttribute(lang === 'id' ? 'data-aria-id' : 'data-aria-en');
    if (label !== null) {
      el.setAttribute('aria-label', label);
    }
  });

  document.querySelectorAll<HTMLButtonElement>('[data-lang-toggle]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(lang === 'id'));
    btn.setAttribute('aria-label', copy.langAria);
    const label = btn.querySelector<HTMLElement>('[data-lang-label]');
    if (label) {
      label.textContent = lang === 'en' ? 'EN / ID' : 'ID / EN';
    }
  });

  // Sync theme button labels in the new language
  applyTheme(state.theme, false);

  // Sync visible project count text
  updateWorksFilter(false);

  // Sync open modal if active
  if (state.activeProject) {
    renderModalContent(state.activeProject, state.activePlateIndex);
  }

  if (shouldAnnounce) {
    announce(lang === 'id' ? 'Bahasa diubah ke Bahasa Indonesia.' : 'Language switched to English.');
  }
}

/* -------------------------------------------------------------------------- */
/* Mobile Navigation Drawer (R-03, R-26, R-32)                                */
/* -------------------------------------------------------------------------- */
const mobileMenuBtn = document.getElementById('mobile-menu-toggle') as HTMLButtonElement | null;
const mobileDrawer = document.getElementById('mobile-nav-drawer') as HTMLDivElement | null;

function setMobileDrawer(open: boolean, restoreFocus = false): void {
  if (!mobileMenuBtn || !mobileDrawer) return;
  mobileDrawer.hidden = !open;
  mobileMenuBtn.setAttribute('aria-expanded', String(open));
  if (!open && restoreFocus) {
    mobileMenuBtn.focus();
  }
}

mobileMenuBtn?.addEventListener('click', () => {
  const isOpen = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
  setMobileDrawer(!isOpen);
});

document.querySelectorAll<HTMLAnchorElement>('[data-mobile-nav-link]').forEach((link) => {
  link.addEventListener('click', () => setMobileDrawer(false));
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobileDrawer && !mobileDrawer.hidden) {
    setMobileDrawer(false, true);
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 820 && mobileDrawer && !mobileDrawer.hidden) {
    setMobileDrawer(false);
  }
});

/* -------------------------------------------------------------------------- */
/* Project Filtering & Search + Empty State (R-27)                            */
/* -------------------------------------------------------------------------- */
const filterButtons = Array.from(
  document.querySelectorAll<HTMLButtonElement>('[data-filter-category]')
);
const searchInput = document.getElementById('project-search') as HTMLInputElement | null;
const projectCards = Array.from(document.querySelectorAll<HTMLElement>('[data-project-card]'));
const flagshipList = document.getElementById('flagship-list');
const exhibitionGrid = document.getElementById('exhibition-grid');
const worksEmpty = document.getElementById('works-empty');
const worksCountLabel = document.getElementById('works-count-label');
const resetFiltersBtn = document.getElementById('reset-filters-btn');

function updateWorksFilter(animateCards = true): void {
  const query = state.query.trim().toLowerCase();
  const visibleCards: HTMLElement[] = [];

  projectCards.forEach((card) => {
    const cardCat = card.getAttribute('data-category');
    const cardSearch = card.getAttribute('data-search') ?? '';
    const matchesCategory = state.category === 'all' || cardCat === state.category;
    const matchesQuery = query.length === 0 || cardSearch.includes(query);
    const shouldShow = matchesCategory && matchesQuery;
    card.hidden = !shouldShow;
    if (shouldShow) {
      visibleCards.push(card);
    }
  });

  if (flagshipList) {
    const flagshipVisible = flagshipList.querySelectorAll('[data-project-card]:not([hidden])').length;
    flagshipList.hidden = flagshipVisible === 0;
  }

  if (exhibitionGrid) {
    const exhibitionVisible = exhibitionGrid.querySelectorAll('[data-project-card]:not([hidden])').length;
    exhibitionGrid.hidden = exhibitionVisible === 0;
  }

  if (worksEmpty) {
    worksEmpty.hidden = visibleCards.length > 0;
  }

  const copy = UI_COPY[state.lang];
  const countText = `${copy.showingPrefix} ${visibleCards.length} ${copy.showingOf} ${PROJECTS.length} ${copy.showingUnit}`;
  if (worksCountLabel) {
    worksCountLabel.textContent = countText;
  }

  if (animateCards && visibleCards.length > 0 && !prefersReducedMotion()) {
    gsap.fromTo(
      visibleCards,
      { opacity: 0, y: 14 },
      {
        opacity: 1,
        y: 0,
        duration: 0.36,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      }
    );
  }

  ScrollTrigger.refresh();
}

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const category = (btn.getAttribute('data-filter-category') ?? 'all') as 'all' | ProjectCategory;
    state.category = category;
    filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    updateWorksFilter(true);
    if (worksCountLabel?.textContent) {
      announce(worksCountLabel.textContent);
    }
  });
});

searchInput?.addEventListener('input', () => {
  state.query = searchInput.value;
  updateWorksFilter(false);
});

resetFiltersBtn?.addEventListener('click', () => {
  state.category = 'all';
  state.query = '';
  if (searchInput) searchInput.value = '';
  filterButtons.forEach((b) =>
    b.setAttribute('aria-pressed', String(b.getAttribute('data-filter-category') === 'all'))
  );
  updateWorksFilter(true);
  if (worksCountLabel?.textContent) {
    announce(worksCountLabel.textContent);
  }
  searchInput?.focus();
});

/* -------------------------------------------------------------------------- */
/* Case Study <dialog> Modal + Multi-Plate Gallery (R-26, R-27, R-32)         */
/* -------------------------------------------------------------------------- */
const dialog = document.getElementById('project-dialog') as HTMLDialogElement | null;
const dialogScroll = document.getElementById('dialog-scroll');
const dialogCloseBtn = document.getElementById('dialog-close-btn') as HTMLButtonElement | null;
const dialogIndex = document.getElementById('dialog-index');
const dialogYear = document.getElementById('dialog-year');
const dialogCategory = document.getElementById('dialog-category');
const dialogTitle = document.getElementById('dialog-title');
const dialogImage = document.getElementById('dialog-image') as HTMLImageElement | null;
const dialogImgLoading = document.getElementById('dialog-img-loading');
const dialogImgError = document.getElementById('dialog-img-error');
const dialogCaption = document.getElementById('dialog-caption');
const dialogThumbs = document.getElementById('dialog-thumbs');
const dialogPlateControls = document.getElementById('dialog-plate-controls');
const dialogPrevBtn = document.getElementById('dialog-prev-plate') as HTMLButtonElement | null;
const dialogNextBtn = document.getElementById('dialog-next-plate') as HTMLButtonElement | null;
const dialogConcept = document.getElementById('dialog-concept');
const dialogExecution = document.getElementById('dialog-execution');
const dialogTakeaway = document.getElementById('dialog-takeaway');
const dialogRole = document.getElementById('dialog-role');
const dialogEvidenceBlock = document.getElementById('dialog-evidence-block');
const dialogEvidence = document.getElementById('dialog-evidence');
const dialogTools = document.getElementById('dialog-tools');
const dialogLinks = document.getElementById('dialog-links');

function renderModalPlate(project: ProjectItem, index: number, animate = false): void {
  const safeIndex = ((index % project.gallery.length) + project.gallery.length) % project.gallery.length;
  state.activePlateIndex = safeIndex;
  const plate = project.gallery[safeIndex];
  const lang = state.lang;

  if (dialogImage && dialogImgLoading && dialogImgError) {
    dialogImgError.hidden = true;
    dialogImgLoading.hidden = false;
    dialogImage.hidden = true;

    dialogImage.onload = () => {
      dialogImgLoading.hidden = true;
      dialogImgError.hidden = true;
      dialogImage.hidden = false;
      if (animate && !prefersReducedMotion()) {
        gsap.fromTo(
          dialogImage,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out', clearProps: 'transform,opacity' }
        );
      }
    };

    dialogImage.onerror = () => {
      dialogImgLoading.hidden = true;
      dialogImage.hidden = true;
      dialogImgError.hidden = false;
    };

    dialogImage.width = plate.width;
    dialogImage.height = plate.height;
    dialogImage.alt = plate.alt[lang];
    dialogImage.src = plate.src;

    if (dialogImage.complete && dialogImage.naturalWidth > 0) {
      dialogImgLoading.hidden = true;
      dialogImgError.hidden = true;
      dialogImage.hidden = false;
    }
  }

  if (dialogCaption) {
    dialogCaption.textContent = plate.caption[lang];
  }

  if (dialogThumbs) {
    dialogThumbs.querySelectorAll<HTMLButtonElement>('button[data-plate-idx]').forEach((btn) => {
      const idx = Number(btn.getAttribute('data-plate-idx'));
      btn.setAttribute('aria-current', String(idx === safeIndex));
    });
  }
}

function renderModalContent(project: ProjectItem, plateIndex = 0): void {
  const lang = state.lang;
  const copy = UI_COPY[lang];

  if (dialogIndex) dialogIndex.textContent = `${project.index} / 06`;
  if (dialogYear) dialogYear.textContent = project.year;
  if (dialogCategory) dialogCategory.textContent = project.categoryLabel[lang];
  if (dialogTitle) dialogTitle.textContent = project.title[lang];
  if (dialogConcept) dialogConcept.textContent = project.concept[lang];
  if (dialogExecution) dialogExecution.textContent = project.execution[lang];
  if (dialogTakeaway) dialogTakeaway.textContent = project.takeaway[lang];
  if (dialogRole) dialogRole.textContent = project.role[lang];

  if (dialogEvidenceBlock && dialogEvidence) {
    if (project.evidence) {
      dialogEvidenceBlock.hidden = false;
      dialogEvidence.textContent = project.evidence[lang];
    } else {
      dialogEvidenceBlock.hidden = true;
      dialogEvidence.textContent = '';
    }
  }

  if (dialogTools) {
    dialogTools.innerHTML = '';
    project.tools.forEach((tool) => {
      const li = document.createElement('li');
      li.className = 'tool-item';
      li.textContent = tool;
      dialogTools.appendChild(li);
    });
  }

  if (dialogLinks) {
    dialogLinks.innerHTML = '';
    if (project.links.length > 0) {
      project.links.forEach((link) => {
        const a = document.createElement('a');
        a.href = link.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.className = 'btn-secondary';
        a.textContent = link.label[lang];
        dialogLinks.appendChild(a);
      });
    } else if (project.linkNote) {
      const p = document.createElement('p');
      p.className = 'mono-meta';
      p.textContent = project.linkNote[lang];
      dialogLinks.appendChild(p);
    }
  }

  const hasMultiplePlates = project.gallery.length > 1;
  if (dialogPlateControls) {
    dialogPlateControls.hidden = !hasMultiplePlates;
  }

  if (dialogPrevBtn) {
    dialogPrevBtn.textContent = lang === 'id' ? 'Sebelumnya' : 'Prev';
    dialogPrevBtn.setAttribute('aria-label', copy.modalPrevPlate);
  }
  if (dialogNextBtn) {
    dialogNextBtn.textContent = lang === 'id' ? 'Berikutnya' : 'Next';
    dialogNextBtn.setAttribute('aria-label', copy.modalNextPlate);
  }

  if (dialogThumbs) {
    dialogThumbs.innerHTML = '';
    dialogThumbs.hidden = !hasMultiplePlates;
    if (hasMultiplePlates) {
      project.gallery.forEach((plate, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'thumb-btn';
        btn.setAttribute('data-plate-idx', String(idx));
        btn.setAttribute('aria-current', String(idx === plateIndex));
        btn.setAttribute(
          'aria-label',
          lang === 'id'
            ? `Lihat gambar ${idx + 1}: ${plate.caption.id}`
            : `View plate ${idx + 1}: ${plate.caption.en}`
        );
        btn.textContent = `0${idx + 1}`;
        btn.addEventListener('click', () => renderModalPlate(project, idx, true));
        dialogThumbs.appendChild(btn);
      });
    }
  }

  renderModalPlate(project, plateIndex, false);
}

function openProjectModal(projectId: string, trigger: HTMLElement | null): void {
  if (!dialog) return;
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return;

  state.activeProject = project;
  state.lastDialogTrigger = trigger;
  renderModalContent(project, 0);

  if (!dialog.open) {
    dialog.showModal();
  }
  if (dialogScroll) {
    dialogScroll.scrollTop = 0;
  }

  if (!prefersReducedMotion()) {
    gsap.fromTo(
      dialog,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out', clearProps: 'transform,opacity' }
    );
  }

  dialogCloseBtn?.focus();
}

function closeProjectModal(): void {
  if (!dialog || !dialog.open) return;
  dialog.close();
}

dialog?.addEventListener('close', () => {
  state.activeProject = null;
  state.lastDialogTrigger?.focus();
  state.lastDialogTrigger = null;
});

dialog?.addEventListener('click', (event) => {
  if (event.target === dialog) {
    closeProjectModal();
  }
});

dialogCloseBtn?.addEventListener('click', closeProjectModal);

dialogPrevBtn?.addEventListener('click', () => {
  if (state.activeProject) {
    renderModalPlate(state.activeProject, state.activePlateIndex - 1, true);
  }
});

dialogNextBtn?.addEventListener('click', () => {
  if (state.activeProject) {
    renderModalPlate(state.activeProject, state.activePlateIndex + 1, true);
  }
});

dialog?.addEventListener('keydown', (event) => {
  if (!state.activeProject || state.activeProject.gallery.length <= 1) return;
  if (event.key === 'ArrowRight') {
    event.preventDefault();
    renderModalPlate(state.activeProject, state.activePlateIndex + 1, true);
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault();
    renderModalPlate(state.activeProject, state.activePlateIndex - 1, true);
  }
});

document.querySelectorAll<HTMLElement>('[data-open-project]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const projectId = btn.getAttribute('data-open-project');
    if (projectId) {
      openProjectModal(projectId, btn);
    }
  });
});

/* -------------------------------------------------------------------------- */
/* Copy Email Button with Live Feedback & Fallback                            */
/* -------------------------------------------------------------------------- */
const copyEmailBtn = document.getElementById('copy-email-btn') as HTMLButtonElement | null;
const copyFeedback = document.getElementById('copy-feedback');

copyEmailBtn?.addEventListener('click', async () => {
  const copy = UI_COPY[state.lang];
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(PROFILE.email);
      if (copyFeedback) copyFeedback.textContent = copy.copySuccess;
      announce(copy.copySuccess);
      return;
    }
    throw new Error('Clipboard API unavailable');
  } catch {
    if (copyFeedback) copyFeedback.textContent = copy.copyError;
    announce(copy.copyError);
  }
});

/* -------------------------------------------------------------------------- */
/* Toggle Wiring                                                              */
/* -------------------------------------------------------------------------- */
document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((btn) => {
  btn.addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark', true);
  });
});

document.querySelectorAll<HTMLButtonElement>('[data-lang-toggle]').forEach((btn) => {
  btn.addEventListener('click', () => {
    applyLanguage(state.lang === 'en' ? 'id' : 'en', true);
  });
});

/* -------------------------------------------------------------------------- */
/* Purposeful GSAP Motion Choreography (MOTION 2, R-19, R-39)                 */
/* -------------------------------------------------------------------------- */
function initMotion(): void {
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // 1. Calm hero typography and specimen entrance on initial load
    gsap.from('[data-reveal="hero"]', {
      y: 20,
      opacity: 0,
      duration: 0.65,
      stagger: 0.08,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
    });

    gsap.from('[data-reveal="hero-media"]', {
      y: 24,
      opacity: 0,
      duration: 0.75,
      delay: 0.12,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
    });

    // 2. Subtle vertical parallax on the featured specimen plate only
    const heroParallax = document.querySelector<HTMLElement>('[data-hero-parallax]');
    if (heroParallax) {
      gsap.fromTo(
        heroParallax,
        { yPercent: -4, scale: 1.05 },
        {
          yPercent: 4,
          scale: 1.05,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }

    // 3. Scroll-triggered section headers and project plates (plays once, never loops)
    gsap.utils.toArray<HTMLElement>('[data-reveal="section"]').forEach((el) => {
      gsap.from(el, {
        y: 22,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 95%',
          once: true,
        },
      });
    });

    gsap.utils.toArray<HTMLElement>('[data-reveal="card"]').forEach((el) => {
      gsap.from(el, {
        y: 26,
        opacity: 0,
        duration: 0.65,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 94%',
          once: true,
        },
      });
    });

    gsap.utils.toArray<HTMLElement>('[data-reveal="ledger"]').forEach((el, idx) => {
      gsap.from(el, {
        y: 18,
        opacity: 0,
        duration: 0.5,
        delay: idx * 0.04,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 95%',
          once: true,
        },
      });
    });
  });
}

/* -------------------------------------------------------------------------- */
/* Bootstrap                                                                  */
/* -------------------------------------------------------------------------- */
applyLanguage(state.lang, false);
applyTheme(state.theme, false);
initMotion();
