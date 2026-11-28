// Screen carousel: supports swipe, arrow buttons, tabs, and keyboard navigation
(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('[data-carousel]').forEach((root) => {
    const track = root.querySelector('.carousel-track');
    if (!track) return;

    const slides = [...track.children];
    const tabs = [...root.querySelectorAll('.carousel-tab')];
    const prevBtn = root.querySelector('.carousel-btn.prev');
    const nextBtn = root.querySelector('.carousel-btn.next');
    const countEl = root.querySelector('.carousel-count');
    const liveEl = root.querySelector('[data-live]');
    const total = slides.length;

    if (total < 2) return;

    let current = 0;
    let ticking = false;
    let locked = false;
    let lockTimer = null;

    const getWidth = () => track.clientWidth;

    const setCurrent = (index, announce) => {
      current = index;

      tabs.forEach((tab, i) => {
        if (i === index) tab.setAttribute('aria-current', 'true');
        else tab.removeAttribute('aria-current');
      });

      slides.forEach((slide, i) => {
        slide.setAttribute('aria-hidden', i === index ? 'false' : 'true');
      });

      if (countEl) countEl.textContent = `${index + 1} / ${total}`;
      if (liveEl && announce) liveEl.textContent = slides[index].getAttribute('aria-label');
    };

    const goTo = (targetIndex) => {
      const nextIndex = (targetIndex + total) % total;
      locked = true;
      clearTimeout(lockTimer);
      lockTimer = setTimeout(() => {
        locked = false;
      }, 700);

      track.scrollTo({
        left: nextIndex * getWidth(),
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });

      setCurrent(nextIndex, true);
    };

    track.addEventListener(
      'scroll',
      () => {
        if (locked || ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          ticking = false;
          const index = Math.round(track.scrollLeft / getWidth());
          if (index !== current && index >= 0 && index < total) {
            setCurrent(index, true);
          }
        });
      },
      { passive: true }
    );

    track.addEventListener('keydown', (e) => {
      const keyMap = {
        ArrowRight: () => goTo(current + 1),
        ArrowLeft: () => goTo(current - 1),
        Home: () => goTo(0),
        End: () => goTo(total - 1),
      };

      if (keyMap[e.key]) {
        e.preventDefault();
        keyMap[e.key]();
      }
    });

    prevBtn?.addEventListener('click', () => goTo(current - 1));
    nextBtn?.addEventListener('click', () => goTo(current + 1));
    tabs.forEach((tab, i) => tab.addEventListener('click', () => goTo(i)));

    window.addEventListener('resize', () => {
      track.scrollTo({ left: current * getWidth(), behavior: 'auto' });
    });

    setCurrent(0, false);
  });
})();