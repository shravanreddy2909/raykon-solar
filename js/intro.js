/**
 * RAYKON SOLAR — Custom Sun Loader & 16-Second Cinematic Video Intro
 */

const INTRO_SESSION_KEY = 'raykon_intro_played_v1';

export function initIntroExperience({ onComplete } = {}) {
  const loader = document.getElementById('sun-loader');
  const introEl = document.getElementById('cinema-intro');
  const video = document.getElementById('intro-video');
  const skipBtn = document.getElementById('skip-intro-btn');
  const soundBtn = document.getElementById('intro-sound-btn');
  const progressBar = document.getElementById('cinema-progress');
  const replayBtn = document.getElementById('replay-intro-btn');

  let introFinished = false;
  let fallbackTimer = null;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const alreadyPlayed = (() => {
    try {
      return sessionStorage.getItem(INTRO_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  })();

  function markSessionPlayed() {
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }

  function hideLoader() {
    if (!loader) return;
    loader.classList.add('is-hidden');
    document.body.classList.remove('is-loading');
  }

  function finishIntro({ immediate = false } = {}) {
    if (introFinished && !immediate) return;
    introFinished = true;
    clearTimeout(fallbackTimer);

    markSessionPlayed();
    document.body.classList.remove('intro-active');
    document.body.classList.remove('is-loading');

    if (video) {
      video.pause();
    }

    if (introEl && !introEl.hidden) {
      if (immediate) {
        introEl.hidden = true;
        introEl.classList.remove('is-fading');
      } else {
        introEl.classList.add('is-fading');
        window.setTimeout(() => {
          introEl.hidden = true;
          introEl.classList.remove('is-fading');
        }, 850);
      }
    }

    if (typeof onComplete === 'function') {
      onComplete();
    }
  }

  function startCinemaIntro() {
    if (!introEl || !video) {
      hideLoader();
      finishIntro({ immediate: true });
      return;
    }

    introFinished = false;
    introEl.hidden = false;
    introEl.classList.remove('is-fading');
    document.body.classList.add('intro-active');

    if (progressBar) progressBar.style.width = '0%';
    video.currentTime = 0;
    video.muted = true;

    if (soundBtn) {
      soundBtn.textContent = 'Sound: Off';
      soundBtn.setAttribute('aria-pressed', 'false');
    }

    const playPromise = video.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          hideLoader();
        })
        .catch(() => {
          // Autoplay prevented by browser policy — enter homepage smoothly
          hideLoader();
          finishIntro({ immediate: false });
        });
    } else {
      hideLoader();
    }

    // Safety guard if video stalls or network drops (16s film + 3s buffer)
    clearTimeout(fallbackTimer);
    fallbackTimer = window.setTimeout(() => {
      if (!introFinished) {
        finishIntro();
      }
    }, 19500);
  }

  if (video) {
    video.addEventListener('timeupdate', () => {
      if (!video.duration || !progressBar) return;
      const pct = Math.min(100, (video.currentTime / video.duration) * 100);
      progressBar.style.width = `${pct.toFixed(2)}%`;
    });

    video.addEventListener('ended', () => {
      if (progressBar) progressBar.style.width = '100%';
      finishIntro();
    });

    video.addEventListener('error', () => {
      hideLoader();
      finishIntro({ immediate: true });
    });
  }

  if (skipBtn) {
    skipBtn.addEventListener('click', () => finishIntro());
  }

  if (soundBtn && video) {
    soundBtn.addEventListener('click', () => {
      video.muted = !video.muted;
      const isOn = !video.muted;
      soundBtn.textContent = isOn ? 'Sound: On' : 'Sound: Off';
      soundBtn.setAttribute('aria-pressed', String(isOn));
    });
  }

  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'auto' });
      startCinemaIntro();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && introEl && !introEl.hidden && !introFinished) {
      finishIntro();
    }
  });

  // Boot sequence: brief sun loader -> either 16s brand film (first visit in session) or straight to homepage
  const bootDelay = alreadyPlayed || prefersReducedMotion ? 450 : 650;

  window.setTimeout(() => {
    if (alreadyPlayed || prefersReducedMotion) {
      hideLoader();
      finishIntro({ immediate: true });
    } else {
      startCinemaIntro();
    }
  }, bootDelay);
}
