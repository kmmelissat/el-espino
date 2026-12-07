"use client";
/* GSAP registrado una sola vez y efectos que se repiten en la landing */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

export { gsap, ScrollTrigger, SplitText, useGSAP };

export const motionOK = "(prefers-reduced-motion: no-preference)";

/* titulares: cada letra sube desde una máscara con un giro leve */
export function riseChars(target: string | Element | Element[], trigger?: Element | string, delay = 0) {
  const split = SplitText.create(target, { type: "lines,chars", mask: "lines" });
  return gsap.from(split.chars, {
    yPercent: 120, rotation: 8, opacity: 0, stagger: 0.022, duration: 0.9, ease: "expo.out", delay,
    scrollTrigger: trigger ? { trigger, start: "top 82%" } : undefined,
  });
}

/* etiquetas pequeñas: la rayita se dibuja y el texto entra */
export function kicker(target: gsap.TweenTarget, trigger?: Element | string) {
  return gsap.from(target, { opacity: 0, x: -24, duration: 0.6, ease: "power3.out", scrollTrigger: trigger ? { trigger, start: "top 85%" } : undefined });
}

/* cuenta un número dentro de un elemento */
export function countUp(el: Element, to: number, opts: { suffix?: string; format?: (n: number) => string; trigger?: Element | string; duration?: number } = {}) {
  const n = { v: 0 };
  const fmt = opts.format ?? ((v: number) => Math.round(v).toLocaleString("es-SV"));
  return gsap.to(n, {
    v: to, duration: opts.duration ?? 2.2, ease: "expo.out",
    onUpdate: () => { el.textContent = fmt(n.v) + (opts.suffix ?? ""); },
    scrollTrigger: opts.trigger ? { trigger: opts.trigger, start: "top 85%" } : undefined,
  });
}

/* inclinación 3D siguiendo el puntero */
export function tilt(el: HTMLElement, max = 8) {
  const rx = gsap.quickTo(el, "rotationX", { duration: 0.5, ease: "power3" });
  const ry = gsap.quickTo(el, "rotationY", { duration: 0.5, ease: "power3" });
  gsap.set(el, { transformPerspective: 900 });
  const move = (e: PointerEvent) => { const b = el.getBoundingClientRect(); ry(((e.clientX - b.left) / b.width - 0.5) * max * 2); rx(-((e.clientY - b.top) / b.height - 0.5) * max * 2); };
  const leave = () => { rx(0); ry(0); };
  el.addEventListener("pointermove", move); el.addEventListener("pointerleave", leave);
  return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
}
