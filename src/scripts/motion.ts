import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __aureliaMotion?: {
      stopScroll: () => void;
      startScroll: () => void;
      animateFilteredCards: (cards: HTMLElement[]) => void;
      animateDrawerContent: (panel: HTMLElement) => void;
    };
  }
}

export function initAureliaMotion() {
  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Ensure fallback reveal classes always stay visible if reduced motion
  if (prefersReduced) {
    document.querySelectorAll('.reveal-up').forEach((el) => el.classList.add('is-visible'));
    return;
  }

  document.documentElement.classList.add('motion-ready');

  // 1. Lenis Smooth Inertia Scroll synced with GSAP ticker
  const lenis = new Lenis({
    lerp: 0.085,
    smoothWheel: true,
    wheelMultiplier: 0.92,
    touchMultiplier: 1.5,
  });

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // Smooth anchor scrolling via Lenis (offset for dripping sticky navbar)
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target as HTMLElement, { offset: -76, duration: 1.1 });
      }
    });
  });

  // 2. Scroll Progress Hairline
  const progressBar = document.getElementById('scroll-progress');
  if (progressBar) {
    gsap.to(progressBar, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.15,
      },
    });
  }

  // 3. Elastic Dripping Navbar stretch reacting to scroll velocity
  const dripSvg = document.querySelector<HTMLElement>('[data-motion-drip]');
  if (dripSvg) {
    gsap.set(dripSvg, { transformOrigin: 'top center' });
    const setDripScale = gsap.quickTo(dripSvg, 'scaleY', {
      duration: 0.45,
      ease: 'elastic.out(1, 0.5)',
    });
    let settleTimer: ReturnType<typeof setTimeout> | null = null;
    lenis.on('scroll', (e: { velocity: number }) => {
      const v = Math.min(Math.abs(e.velocity || 0), 28);
      const scale = 1 + (v / 28) * 0.42;
      setDripScale(scale);
      if (settleTimer) clearTimeout(settleTimer);
      settleTimer = setTimeout(() => setDripScale(1), 90);
    });
  }

  // 4. Hero First-Impression Entrance Choreography (fast & airy ~0.95s)
  const heroTl = gsap.timeline({ defaults: { ease: 'power4.out' } });
  const navHeader = document.querySelector('header');
  if (navHeader) {
    heroTl.from(navHeader, { y: -26, opacity: 0, duration: 0.7 }, 0);
  }
  if (document.querySelector('[data-hero-wordmark]')) {
    heroTl.from(
      '[data-hero-wordmark]',
      { y: 55, scale: 1.08, opacity: 0, duration: 1.05, ease: 'expo.out' },
      0.08
    );
  }
  if (document.querySelector('[data-hero-model]')) {
    heroTl.from(
      '[data-hero-model]',
      { y: 48, scale: 1.05, opacity: 0, duration: 1.0, ease: 'power3.out' },
      0.16
    );
  }
  if (document.querySelectorAll('[data-hero-top]').length) {
    heroTl.from('[data-hero-top]', { y: -14, opacity: 0, stagger: 0.08, duration: 0.6 }, 0.25);
  }
  if (document.querySelector('[data-hero-badge]')) {
    heroTl.from(
      '[data-hero-badge]',
      { y: 28, opacity: 0, scale: 0.94, duration: 0.75, ease: 'back.out(1.4)' },
      0.34
    );
  }
  if (document.querySelector('[data-hero-cta]')) {
    heroTl.from('[data-hero-cta]', { y: 24, opacity: 0, duration: 0.7 }, 0.4);
  }

  // 5. Hero Multi-Plane Scroll Parallax (desktop only — prevents overlap/conflicts on stacked mobile!)
  const heroSec = document.getElementById('beranda');
  if (heroSec) {
    const wordmark = heroSec.querySelector('[data-hero-wordmark]');
    const model = heroSec.querySelector('[data-hero-model]');
    const badge = heroSec.querySelector('[data-hero-badge]');
    const cta = heroSec.querySelector('[data-hero-cta]');

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      if (wordmark) {
        gsap.fromTo(
          wordmark,
          { xPercent: 0, yPercent: 0, scale: 1 },
          {
            xPercent: -8,
            yPercent: -14,
            scale: 1.04,
            ease: 'none',
            immediateRender: false,
            scrollTrigger: {
              trigger: heroSec,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.9,
            },
          }
        );
      }
      if (model) {
        gsap.fromTo(
          model,
          { yPercent: 0, scale: 1 },
          {
            yPercent: 7,
            scale: 1.03,
            ease: 'none',
            immediateRender: false,
            scrollTrigger: {
              trigger: heroSec,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.9,
            },
          }
        );
      }
      if (badge) {
        gsap.fromTo(
          badge,
          { y: 0 },
          {
            y: -26,
            ease: 'none',
            immediateRender: false,
            scrollTrigger: {
              trigger: heroSec,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        );
      }
      if (cta) {
        gsap.fromTo(
          cta,
          { y: 0 },
          {
            y: -18,
            ease: 'none',
            immediateRender: false,
            scrollTrigger: {
              trigger: heroSec,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        );
      }
    });

    // Subtle wordmark drift on mobile/tablet ONLY (never overlaps stacked cards!)
    mm.add('(max-width: 1023px)', () => {
      if (wordmark) {
        gsap.fromTo(
          wordmark,
          { xPercent: 0 },
          {
            xPercent: -10,
            ease: 'none',
            immediateRender: false,
            scrollTrigger: {
              trigger: heroSec,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        );
      }
    });
  }

  // 6. Smooth Scroll-Triggered Reveal-Up Elements
  ScrollTrigger.batch('.reveal-up', {
    start: 'top 86%',
    once: true,
    onEnter: (batch) => {
      batch.forEach((el) => el.classList.add('is-visible'));
    },
  });

  // 7. Editorial Image Curtain Reveals ([data-curtain])
  document.querySelectorAll<HTMLElement>('[data-curtain]').forEach((wrap) => {
    const img = wrap.querySelector('img');
    const radius = wrap.dataset.curtainRadius || '24px';
    gsap.fromTo(
      wrap,
      { clipPath: `inset(12% 0% 0% 0% round ${radius})` },
      {
        clipPath: `inset(0% 0% 0% 0% round ${radius})`,
        duration: 1.0,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: wrap,
          start: 'top 85%',
          once: true,
        },
      }
    );
    if (img) {
      gsap.fromTo(
        img,
        { scale: 1.14 },
        {
          scale: 1.0,
          duration: 1.25,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 85%',
            once: true,
          },
        }
      );
    }
  });

  // 8. Philosophy Inline Micro-Photo Elastic Pop (always visible, gentle elastic pop)
  const inlinePops = document.querySelectorAll('[data-inline-pop]');
  if (inlinePops.length) {
    gsap.fromTo(
      inlinePops,
      { scale: 0.72, rotation: -12 },
      {
        scale: 1,
        rotation: 0,
        duration: 0.65,
        stagger: 0.14,
        ease: 'back.out(2)',
        scrollTrigger: {
          trigger: '#filosofi',
          start: 'top 92%',
          once: true,
        },
      }
    );
  }

  // 9. Animated Rating Counter (4.9★)
  document.querySelectorAll<HTMLElement>('[data-counter]').forEach((el) => {
    const target = parseFloat(el.dataset.counter || '0');
    const decimals = el.dataset.counterDecimals ? parseInt(el.dataset.counterDecimals, 10) : 1;
    const obj = { val: 0 };
    gsap.to(obj, {
      val: target,
      duration: 1.4,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 84%',
        once: true,
      },
      onUpdate: () => {
        el.textContent = obj.val.toFixed(decimals);
      },
    });
  });

  // 10. Scrubbed Vertical & Rotational Parallax ([data-scrub-y])
  document.querySelectorAll<HTMLElement>('[data-scrub-y]').forEach((el) => {
    const yVal = parseFloat(el.dataset.scrubY || '-36');
    const rotVal = parseFloat(el.dataset.scrubRot || '0');
    gsap.fromTo(
      el,
      { y: -yVal * 0.45, rotation: rotVal ? -rotVal * 0.5 : 0 },
      {
        y: yVal,
        rotation: rotVal,
        ease: 'none',
        scrollTrigger: {
          trigger: el.closest('section') || el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      }
    );
  });

  // 11. Continuous slow spin for circular stamp badge
  document.querySelectorAll<HTMLElement>('[data-spin-slow]').forEach((el) => {
    gsap.to(el, {
      rotation: 360,
      duration: 24,
      ease: 'none',
      repeat: -1,
    });
  });

  // 12. Moodboard Polaroid Scatter-to-Settle
  const polaroids = document.querySelectorAll<HTMLElement>('[data-polaroid]');
  if (polaroids.length) {
    polaroids.forEach((card, i) => {
      const fromY = (i % 2 === 0 ? 48 : 70);
      const fromRot = i % 2 === 0 ? -7 : 7;
      gsap.from(card, {
        y: fromY,
        rotation: fromRot,
        scale: 0.94,
        opacity: 0,
        duration: 0.95,
        ease: 'power3.out',
        delay: i * 0.08,
        scrollTrigger: {
          trigger: card.closest('section') || card,
          start: 'top 76%',
          once: true,
        },
      });
    });
  }

  // 13. Services Floating Card Stagger Entry
  const serviceCards = document.querySelectorAll<HTMLElement>('[data-treatment-card]');
  if (serviceCards.length) {
    gsap.from(serviceCards, {
      y: 34,
      opacity: 0,
      duration: 0.72,
      stagger: 0.07,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '#treatment-showcase-grid',
        start: 'top 84%',
        once: true,
      },
    });
  }

  // 14. Coral Macro Banner Giant Serum Bottle Dramatic Scrub
  const macroBottle = document.querySelector<HTMLElement>('[data-macro-bottle]');
  if (macroBottle) {
    gsap.fromTo(
      macroBottle,
      { y: 70, rotation: -26, scale: 0.92 },
      {
        y: -45,
        rotation: -12,
        scale: 1.06,
        ease: 'none',
        scrollTrigger: {
          trigger: macroBottle.closest('[data-macro-banner]') || macroBottle,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.1,
        },
      }
    );
  }

  // 15. Footer Giant Wordmark Rise + Tilted Tube Glide
  const footerWordmark = document.querySelector<HTMLElement>('[data-footer-wordmark]');
  const footerTube = document.querySelector<HTMLElement>('[data-footer-tube]');
  if (footerWordmark) {
    gsap.from(footerWordmark, {
      yPercent: 45,
      opacity: 0.2,
      duration: 1.05,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: 'footer',
        start: 'top 88%',
        once: true,
      },
    });
  }
  if (footerTube) {
    gsap.from(footerTube, {
      y: -70,
      rotation: -12,
      opacity: 0,
      duration: 1.1,
      ease: 'back.out(1.4)',
      scrollTrigger: {
        trigger: 'footer',
        start: 'top 82%',
        once: true,
      },
    });
  }

  // 16. Magnetic Pill Buttons (Desktop fine pointer only)
  const isFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
  if (isFinePointer) {
    document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((btn) => {
      const xTo = gsap.quickTo(btn, 'x', { duration: 0.4, ease: 'power3.out' });
      const yTo = gsap.quickTo(btn, 'y', { duration: 0.4, ease: 'power3.out' });

      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width / 2);
        const relY = e.clientY - (rect.top + rect.height / 2);
        xTo(relX * 0.22);
        yTo(relY * 0.28);
      });

      btn.addEventListener('mouseleave', () => {
        xTo(0);
        yTo(0);
      });
    });
  }

  // Public helpers for interactive controls
  window.__aureliaMotion = {
    stopScroll: () => lenis.stop(),
    startScroll: () => lenis.start(),
    animateFilteredCards: (cards) => {
      if (!cards.length) return;
      gsap.fromTo(
        cards,
        { y: 20, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.055,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    },
    animateDrawerContent: (panel) => {
      const items = panel.querySelectorAll('[data-drawer-stagger]');
      if (!items.length) return;
      gsap.fromTo(
        items,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.48,
          stagger: 0.06,
          delay: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    },
  };
}
