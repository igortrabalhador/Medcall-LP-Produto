import { useEffect } from "react";
import { Spring, animateSprings } from "./spring";

/**
 * Motion layer for MedCall Landing Page:
 * - Subtle pointer-following glow in Hero (desktop fine-pointer only, direct GPU transform)
 * - Magnetic CTA micro-interaction (desktop fine-pointer only, direct GPU transform)
 * - Auto-hiding floating header on scroll down
 * - Sticky mobile CTA visibility (hidden over Hero and final form)
 * - Scroll-linked progress rail on section 04 (Como comeca)
 */
export function useMotion() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];
    const on = <K extends keyof WindowEventMap>(
      target: Window | Document | HTMLElement,
      type: K | string,
      fn: (e: never) => void,
      opts?: AddEventListenerOptions,
    ) => {
      target.addEventListener(type, fn as EventListener, opts);
      cleanups.push(() => target.removeEventListener(type, fn as EventListener, opts));
    };

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

    const hero = document.getElementById("topo");
    const glow = document.getElementById("heroGlow");

    // 1. Hero ambient glow (direct transform on the glow element, never via parent CSS var)
    if (finePointer && !reduce && hero && glow) {
      const rect = hero.getBoundingClientRect();
      const gx = new Spring(rect.width * 0.65, 65);
      const gy = new Spring(rect.height * 0.35, 65);
      const paint = () => {
        glow.style.transform = `translate3d(${gx.x.toFixed(1)}px, ${gy.x.toFixed(1)}px, 0) translate(-50%, -50%)`;
      };
      const kick = animateSprings([gx, gy], paint);
      paint();

      on(hero, "pointermove", (e: PointerEvent) => {
        const b = hero.getBoundingClientRect();
        gx.t = e.clientX - b.left;
        gy.t = e.clientY - b.top;
        kick();
      });
      cleanups.push(kick.cancel);
    }

    // 2. Subtle magnetic pull on primary CTAs (capped at +/- 5px, direct transform)
    if (finePointer && !reduce) {
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        const sx = new Spring(0, 220);
        const sy = new Spring(0, 220);
        const kick = animateSprings([sx, sy], () => {
          if (sx.x === 0 && sy.x === 0) {
            el.style.transform = "";
          } else {
            el.style.transform = `translate3d(${sx.x.toFixed(2)}px, ${sy.x.toFixed(2)}px, 0)`;
          }
        });

        on(el, "pointermove", (e: PointerEvent) => {
          const b = el.getBoundingClientRect();
          const dx = Math.max(-5, Math.min(5, (e.clientX - b.left - b.width / 2) * 0.12));
          const dy = Math.max(-4, Math.min(4, (e.clientY - b.top - b.height / 2) * 0.18));
          sx.t = dx;
          sy.t = dy;
          kick();
        });

        on(el, "pointerleave", () => {
          sx.t = 0;
          sy.t = 0;
          kick();
        });

        cleanups.push(kick.cancel);
      });
    }

    // 3. Smooth anchor scrolling
    on(document, "click", (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute("href")?.slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      history.replaceState(null, "", `#${id}`);
    });

    // 4. Header hide on scroll down, show on scroll up
    const hdr = document.getElementById("siteHeader");
    let lastY = scrollY;
    let ticking = false;
    let hidden = false;

    on(
      window,
      "scroll",
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const y = scrollY;
          if (Math.abs(y - lastY) > 8) {
            const nextHidden = y > lastY && y > 360;
            if (nextHidden !== hidden) {
              hidden = nextHidden;
              hdr?.classList.toggle("hide", nextHidden);
            }
            lastY = y;
          }
          ticking = false;
        });
      },
      { passive: true },
    );

    // 5. Sticky mobile CTA visibility (appears only between Hero and Final Form)
    const sticky = document.getElementById("stickyMobileCta");
    const finalForm = document.getElementById("agendar");
    if (sticky && hero && finalForm) {
      let heroOut = false;
      let finalIn = false;
      const sync = () => sticky.classList.toggle("on", heroOut && !finalIn);

      const ioHero = new IntersectionObserver((entries) => {
        heroOut = !(entries[0]?.isIntersecting ?? true);
        sync();
      });
      const ioFinal = new IntersectionObserver(
        (entries) => {
          finalIn = entries[0]?.isIntersecting ?? false;
          sync();
        },
        { threshold: 0.1 },
      );

      ioHero.observe(hero);
      ioFinal.observe(finalForm);
      cleanups.push(() => {
        ioHero.disconnect();
        ioFinal.disconnect();
      });
    }

    // 6. Scroll-linked progress rail on Section 04 (Como comeca)
    const railFill = document.getElementById("startRailFill");
    let cancelled = false;
    let revertGsap: (() => void) | undefined;

    if (!reduce && railFill) {
      Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([gsapMod, stMod]) => {
        if (cancelled) return;
        const { gsap } = gsapMod;
        const { ScrollTrigger } = stMod;
        gsap.registerPlugin(ScrollTrigger);
        ScrollTrigger.config({ ignoreMobileResize: true });

        const ctx = gsap.context(() => {
          gsap.fromTo(
            railFill,
            { scaleX: 0.08 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: "#como-comeca",
                start: "top 75%",
                end: "center 45%",
                scrub: 0.4,
              },
            },
          );
        });
        revertGsap = () => ctx.revert();
      });
    }

    return () => {
      cancelled = true;
      revertGsap?.();
      for (const fn of cleanups) fn();
    };
  }, []);
}
