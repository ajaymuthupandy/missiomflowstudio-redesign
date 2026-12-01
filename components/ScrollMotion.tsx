"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      const groups = gsap.utils.toArray<HTMLElement>(
        "[data-scroll-content], .day-tabs, .class-thumbnails, .training-date, .teacher-practices, .contact-details",
      );

      groups.forEach((group) => {
        gsap.fromTo(
          group.children,
          { opacity: 0.35, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.07,
            ease: "power3.out",
            scrollTrigger: { trigger: group, start: "top 88%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("main > section").forEach((section, index) => {
        const heading = section.querySelector("h2");
        if (!heading) return;
        gsap.fromTo(
          heading,
          { opacity: 0.35, x: index % 2 === 0 ? -32 : 32 },
          {
            opacity: 1,
            x: 0,
            ease: "none",
            scrollTrigger: { trigger: section, start: "top 92%", end: "top 48%", scrub: 0.7 },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-scroll-image]").forEach((frame) => {
        const image = frame.querySelector("img");
        if (!image) return;
        gsap.fromTo(
          image,
          { scale: 1.03 },
          {
            scale: 1.09,
            ease: "none",
            scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: 0.6 },
          },
        );
      });

      gsap.set(".price-card", { transformPerspective: 900, transformOrigin: "center bottom" });
      const pricingTimeline = gsap.timeline({
        scrollTrigger: { trigger: "#pricing .price-grid", start: "top 90%", end: "top 35%", scrub: 0.8 },
      });
      pricingTimeline
        .fromTo(".price-visual", { x: -70, opacity: 0.25 }, { x: 0, opacity: 1, ease: "none" }, 0)
        .fromTo(
          ".price-card",
          { x: (index) => index % 2 === 0 ? 70 : -70, opacity: 0.25, rotateY: (index) => index % 2 === 0 ? 18 : -18 },
          { x: 0, opacity: 1, rotateY: 0, stagger: 0.15, ease: "none" },
          0,
        );

      gsap.to(".hero-bottom", {
        opacity: 0.15,
        y: -20,
        ease: "none",
        scrollTrigger: { trigger: "#home", start: "top top", end: "bottom top", scrub: 0.6 },
      });

      gsap.fromTo(
        ".site-footer > div",
        { opacity: 0.35, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".site-footer", start: "top 92%", once: true },
        },
      );
    });

    const refresh = () => ScrollTrigger.refresh();
    document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh);
    return () => {
      window.removeEventListener("load", refresh);
      context.revert();
    };
  }, []);

  return null;
}
