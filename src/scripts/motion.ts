import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
gsap.ticker.lagSmoothing(500, 33);

declare global {
  interface Window {
    __aureliaMotion?: {
      stopScroll: () => void;
      startScroll: () => void;
      animateFilteredCards: (cards: HTMLElement[]) => void;
      animateDrawerContent: (panel: HTMLElement) => void;
    };
    __refreshScrollTriggers?: () => void;
  }
}

let __aureliaMotionInited = false;

export function initAureliaMotion() {
  if (__aureliaMotionInited) return;
  __aureliaMotionInited = true;

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    document.querySelectorAll('.reveal-up').forEach((el) => el.classList.add('is-visible'));
    return;
  }

  document.documentElement.classList.add('motion-ready');

  const isFinePointer = Boolean(
    window.matchMedia && window.matchMedia('(pointer: fine)').matches
  );

  // 1. Native Browser Scroll (zero wheel hijacking / zero slippery glide)
  // Smooth anchor scrolling only when clicking in-page #hash links
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const top = (target as HTMLElement).getBoundingClientRect().top + window.scrollY - 76;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // 2. Scroll Progress Hairline (gentle scrub damping for native wheel steps)
  const progressBar = document.getElementById('scroll-progress');
  if (progressBar) {
    gsap.to(progressBar, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.25,
      },
    });
  }

  // 3. Pause continuous ambient CSS animations & slow-spin whenever off-screen
  const spinTweens = new Map<Element, gsap.core.Tween>();
  document.querySelectorAll<HTMLElement>('[data-spin-slow]').forEach((el) => {
    const tween = gsap.to(el, {
      rotation: 360,
      duration: 28,
      ease: 'none',
      repeat: -1,
      paused: true,
    });
    spinTweens.set(el, tween);
  });

  const ambientTargets = document.querySelectorAll<HTMLElement>('#beranda, #rekomendasi, [data-spin-slow]');
  if ('IntersectionObserver' in window && ambientTargets.length) {
    const ambientObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          el.classList.toggle('is-inview', entry.isIntersecting);
          const spin = spinTweens.get(el);
          if (spin) {
            if (entry.isIntersecting) spin.play();
            else spin.pause();
          }
        });
      },
      { rootMargin: '120px 0px 120px 0px', threshold: 0 }
    );
    ambientTargets.forEach((el) => ambientObserver.observe(el));
  } else {
    ambientTargets.forEach((el) => {
      el.classList.add('is-inview');
      spinTweens.get(el)?.play();
    });
  }

  // 4. Calm Hero Entrance Choreography + Gentle Desktop Parallax
  const heroSec = document.getElementById('beranda');
  if (heroSec) {
    const wordmark = heroSec.querySelector('[data-hero-wordmark]');
    const model = heroSec.querySelector('[data-hero-model]');
    const topItems = heroSec.querySelectorAll('[data-hero-top]');
    const badge = heroSec.querySelector('[data-hero-badge]');
    const cta = heroSec.querySelector('[data-hero-cta]');

    let parallaxBound = false;
    const setupHeroParallax = () => {
      if (parallaxBound) return;
      parallaxBound = true;
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        if (wordmark) {
          gsap.fromTo(
            wordmark,
            { xPercent: 0, yPercent: 0 },
            {
              xPercent: -5,
              yPercent: -10,
              ease: 'none',
              immediateRender: false,
              scrollTrigger: {
                trigger: heroSec,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.85,
              },
            }
          );
        }
        if (model) {
          gsap.fromTo(
            model,
            { yPercent: 0 },
            {
              yPercent: 5,
              ease: 'none',
              immediateRender: false,
              scrollTrigger: {
                trigger: heroSec,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.85,
              },
            }
          );
        }
        if (badge) {
          gsap.fromTo(
            badge,
            { y: 0 },
            {
              y: -18,
              ease: 'none',
              immediateRender: false,
              scrollTrigger: {
                trigger: heroSec,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.85,
              },
            }
          );
        }
        if (cta) {
          gsap.fromTo(
            cta,
            { y: 0 },
            {
              y: -14,
              ease: 'none',
              immediateRender: false,
              scrollTrigger: {
                trigger: heroSec,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.85,
              },
            }
          );
        }
      });
    };

    if (window.scrollY > 40) {
      setupHeroParallax();
    } else {
      const heroTl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: setupHeroParallax,
      });
      if (wordmark) {
        heroTl.from(wordmark, { y: 28, opacity: 0, duration: 1.0, ease: 'power3.out' }, 0.04);
      }
      if (model) {
        heroTl.from(model, { y: 26, opacity: 0, duration: 1.0, ease: 'power3.out' }, 0.12);
      }
      if (topItems.length) {
        heroTl.from(topItems, { y: -8, opacity: 0, stagger: 0.08, duration: 0.7, clearProps: 'transform,opacity' }, 0.18);
      }
      if (badge) {
        heroTl.from(badge, { y: 18, opacity: 0, duration: 0.8 }, 0.26);
      }
      if (cta) {
        heroTl.from(cta, { y: 16, opacity: 0, duration: 0.8 }, 0.32);
      }
    }
  }

  // 5. Calm GPU-Only Image Reveals ([data-curtain], no software clip-path repaint)
  document.querySelectorAll<HTMLElement>('[data-curtain]').forEach((wrap) => {
    gsap.fromTo(
      wrap,
      { y: 22, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.95,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: wrap,
          start: 'top 88%',
          once: true,
        },
      }
    );
  });

  // 6. Philosophy Inline Micro-Photo Gentle Reveal
  const inlinePops = document.querySelectorAll('[data-inline-pop]');
  if (inlinePops.length) {
    gsap.fromTo(
      inlinePops,
      { scale: 0.84, rotation: -6 },
      {
        scale: 1,
        rotation: 0,
        duration: 0.8,
        stagger: 0.16,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '#filosofi',
          start: 'top 88%',
          once: true,
        },
      }
    );
  }

  // 7. Animated Rating Counter (4.9★)
  document.querySelectorAll<HTMLElement>('[data-counter]').forEach((el) => {
    const target = parseFloat(el.dataset.counter || '0');
    const decimals = el.dataset.counterDecimals ? parseInt(el.dataset.counterDecimals, 10) : 1;
    const obj = { val: 0 };
    gsap.to(obj, {
      val: target,
      duration: 1.45,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 86%',
        once: true,
      },
      onUpdate: () => {
        el.textContent = obj.val.toFixed(decimals);
      },
    });
  });

  // 8. Gentle Scrubbed Parallax (desktop/tablet >= 768px only, damped for native wheel scroll)
  const scrubMm = gsap.matchMedia();
  scrubMm.add('(min-width: 768px)', () => {
    document.querySelectorAll<HTMLElement>('[data-scrub-y]').forEach((el) => {
      const yVal = parseFloat(el.dataset.scrubY || '-28') * 0.8;
      const rotVal = parseFloat(el.dataset.scrubRot || '0') * 0.8;
      gsap.fromTo(
        el,
        { y: -yVal * 0.4, rotation: rotVal ? -rotVal * 0.4 : 0 },
        {
          y: yVal,
          rotation: rotVal,
          ease: 'none',
          scrollTrigger: {
            trigger: el.closest('section') || el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.9,
          },
        }
      );
    });

    const macroBottle = document.querySelector<HTMLElement>('[data-macro-bottle]');
    if (macroBottle) {
      gsap.fromTo(
        macroBottle,
        { y: 42, rotation: -20, scale: 0.96 },
        {
          y: -32,
          rotation: -12,
          scale: 1.03,
          ease: 'none',
          scrollTrigger: {
            trigger: macroBottle.closest('[data-macro-banner]') || macroBottle,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.9,
          },
        }
      );
    }
  });

  // 9. Moodboard Polaroid Calm Settle
  const polaroids = document.querySelectorAll<HTMLElement>('[data-polaroid]');
  if (polaroids.length) {
    polaroids.forEach((card, i) => {
      const fromY = i % 2 === 0 ? 28 : 40;
      const fromRot = i % 2 === 0 ? -4 : 4;
      gsap.from(card, {
        y: fromY,
        rotation: fromRot,
        scale: 0.97,
        opacity: 0,
        duration: 0.95,
        ease: 'power2.out',
        delay: i * 0.08,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: card.closest('section') || card,
          start: 'top 82%',
          once: true,
        },
      });
    });
  }

  // 10. Services Floating Card Calm Stagger Entry
  const serviceCards = document.querySelectorAll<HTMLElement>('[data-treatment-card]');
  if (serviceCards.length) {
    gsap.from(serviceCards, {
      y: 24,
      opacity: 0,
      duration: 0.85,
      stagger: 0.08,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '#treatment-showcase-grid',
        start: 'top 86%',
        once: true,
      },
    });
  }

  // 11. Footer Giant Wordmark Rise + Tilted Tube Glide
  const footerWordmark = document.querySelector<HTMLElement>('[data-footer-wordmark]');
  const footerTube = document.querySelector<HTMLElement>('[data-footer-tube]');
  if (footerWordmark) {
    gsap.from(footerWordmark, {
      yPercent: 36,
      opacity: 0.2,
      duration: 1.05,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: 'footer',
        start: 'top 92%',
        once: true,
      },
    });
  }
  if (footerTube) {
    gsap.from(footerTube, {
      y: -42,
      rotation: -8,
      opacity: 0,
      duration: 1.05,
      ease: 'power3.out',
      clearProps: 'opacity',
      scrollTrigger: {
        trigger: 'footer',
        start: 'top 88%',
        once: true,
      },
    });
  }

  // 12. Subtle Magnetic Pill Buttons (Desktop fine pointer only)
  if (isFinePointer) {
    document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((btn) => {
      const xTo = gsap.quickTo(btn, 'x', { duration: 0.45, ease: 'power3.out' });
      const yTo = gsap.quickTo(btn, 'y', { duration: 0.45, ease: 'power3.out' });

      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width / 2);
        const relY = e.clientY - (rect.top + rect.height / 2);
        xTo(relX * 0.15);
        yTo(relY * 0.18);
      });

      btn.addEventListener('mouseleave', () => {
        xTo(0);
        yTo(0);
      });
    });
  }

  // 13. Debounced ScrollTrigger refresh helper
  let refreshRaf: number | null = null;
  const scheduleRefresh = () => {
    if (refreshRaf !== null) return;
    refreshRaf = requestAnimationFrame(() => {
      refreshRaf = null;
      ScrollTrigger.refresh();
    });
  };
  window.__refreshScrollTriggers = scheduleRefresh;

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(scheduleRefresh).catch(() => {});
  }
  window.addEventListener('load', scheduleRefresh, { once: true });

  // Public helpers for interactive controls (native scroll uses body overflow lock in BaseLayout)
  window.__aureliaMotion = {
    stopScroll: () => {},
    startScroll: () => {},
    animateFilteredCards: (cards) => {
      if (!cards.length) return;
      gsap.fromTo(
        cards,
        { y: 18, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
      scheduleRefresh();
    },
    animateDrawerContent: (panel) => {
      const items = panel.querySelectorAll('[data-drawer-stagger]');
      if (!items.length) return;
      gsap.fromTo(
        items,
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.06,
          delay: 0.1,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    },
  };
}
