/**
 * RAYKON SOLAR — Scrollytelling, Parallax, Reveal & Navigation Spy
 */

export function initScrollytelling() {
  const header = document.getElementById('site-header');
  const progressFill = document.getElementById('scroll-progress-fill');
  const navLinks = Array.from(document.querySelectorAll('.nav-link[data-section]'));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Reveal elements on scroll
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            revealIO.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealIO.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-in'));
  }

  // 2. Sticky Scrollytelling Synchronization (#story)
  const storySteps = Array.from(document.querySelectorAll('.story-step'));
  const storyImages = Array.from(document.querySelectorAll('.story-img'));
  const hudStep = document.getElementById('story-hud-step');
  const hudCaption = document.getElementById('story-hud-caption');
  const railFill = document.getElementById('story-rail-fill');

  const stepCaptions = [
    'Solar Genesis — Direct Conversion',
    'Built to Endure — 20 to 25 Years',
    'On-Ground EPC — Kurnool & Anantapur',
  ];

  function setActiveStoryStep(stepIdx) {
    storySteps.forEach((el, idx) => {
      el.classList.toggle('is-active', idx === stepIdx);
    });
    storyImages.forEach((img, idx) => {
      img.classList.toggle('is-active', idx === stepIdx);
    });
    if (hudStep) {
      hudStep.textContent = `CHAPTER 0${stepIdx + 1} / 0${storySteps.length}`;
    }
    if (hudCaption) {
      hudCaption.textContent = stepCaptions[stepIdx] || '';
    }
    if (railFill && storySteps.length > 0) {
      const pct = ((stepIdx + 1) / storySteps.length) * 100;
      railFill.style.height = `${pct}%`;
    }
  }

  if (storySteps.length && 'IntersectionObserver' in window) {
    const storyIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.step || 0);
            setActiveStoryStep(idx);
          }
        });
      },
      { rootMargin: '-38% 0px -38% 0px', threshold: 0.05 }
    );
    storySteps.forEach((step) => storyIO.observe(step));
  }

  // 3. Numeric Counters
  const counters = Array.from(document.querySelectorAll('.counter'));
  function animateCounter(el) {
    const target = Number(el.dataset.target || 0);
    const suffix = el.dataset.suffix || '';
    if (prefersReducedMotion || target <= 0) {
      el.textContent = `${target}${suffix}`;
      return;
    }

    const duration = 1100;
    const start = performance.now();

    function frame(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      el.textContent = `${current}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        el.textContent = `${target}${suffix}`;
      }
    }

    requestAnimationFrame(frame);
  }

  if (counters.length && 'IntersectionObserver' in window) {
    const counterIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterIO.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((c) => counterIO.observe(c));
  }

  // 4. Active Section Spy
  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  if (sections.length && 'IntersectionObserver' in window) {
    const navIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((l) => {
              l.classList.toggle('is-active', l.dataset.section === id);
            });
          }
        });
      },
      { rootMargin: '-42% 0px -48% 0px', threshold: 0.01 }
    );
    sections.forEach((sec) => navIO.observe(sec));
  }

  // 5. Passive Scroll Progress & Subtle Parallax
  const parallaxEls = Array.from(document.querySelectorAll('[data-parallax]'));
  let ticking = false;

  function onScrollFrame() {
    ticking = false;
    const scrollY = window.scrollY || window.pageYOffset;

    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 36);
    }

    if (progressFill) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
      progressFill.style.width = `${pct.toFixed(2)}%`;
    }

    if (!prefersReducedMotion && window.innerWidth >= 900) {
      parallaxEls.forEach((el) => {
        const speed = Number(el.dataset.parallax || 0.15);
        const rect = el.parentElement.getBoundingClientRect();
        if (rect.bottom >= -100 && rect.top <= window.innerHeight + 100) {
          const offset = (rect.top * speed * -0.35).toFixed(1);
          el.style.transform = `translate3d(0, ${offset}px, 0)`;
        }
      });
    }
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScrollFrame);
      }
    },
    { passive: true }
  );

  onScrollFrame();
}

export function revealHeroSequence() {
  const heroItems = document.querySelectorAll('.reveal-hero');
  heroItems.forEach((el, idx) => {
    window.setTimeout(() => {
      el.classList.add('is-in');
    }, idx * 90);
  });
}
