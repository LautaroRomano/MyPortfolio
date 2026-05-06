"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

function prefersReducedMotion() {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function PortfolioGsapEffects() {
  useLayoutEffect(() => {
    if (prefersReducedMotion()) {
      gsap.utils
        .toArray<HTMLElement>(
          ".reveal, .hero-anim, .project-card-reveal, .skill-badge-reveal",
        )
        .forEach((el) => {
          el.style.opacity = "1";
          el.style.transform = "none";
        });
      return undefined;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".project-card-reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".skill-badge-reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, scale: 0.95 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.4,
            ease: "back.out(1.7)",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          },
        );
      });

      gsap.from(".hero-anim", {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power3.out",
        delay: 0.2,
        stagger: 0.06,
      });

      document.querySelectorAll("section[id]").forEach((sec) => {
        const id = sec.id;
        if (!id) return;
        ScrollTrigger.create({
          trigger: sec as Element,
          start: "top center",
          end: "bottom center",
          onEnter: () =>
            window.dispatchEvent(
              new CustomEvent("portfolio:set-active-nav", { detail: id }),
            ),
          onEnterBack: () =>
            window.dispatchEvent(
              new CustomEvent("portfolio:set-active-nav", { detail: id }),
            ),
        });
      });
    });

    return () => {
      ctx.revert();
    };
  }, []);

  return null;
}
