"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { PETITION_URL } from "../constants";

gsap.registerPlugin(ScrollTrigger, SplitText, Draggable, InertiaPlugin, useGSAP);

const climate = { fontVariationSettings: "'YEAR' 2030" };

const actions = [
  { title: "Firma la petición", text: "Cada nombre suma. Mientras más seamos, más difícil es ignorar al bosque.", cta: "Firmar", href: PETITION_URL },
  { title: "Haz ruido", text: "Sube una historia con #TodosSomosElEspino. Que nadie diga que no sabía.", cta: "Compartir", href: "#compartir" },
  { title: "Invita a alguien", text: "Tu familia, tu grupo de amigos, tu salón de clases. Un bosque se cuida entre muchos.", cta: "Invitar", href: "#compartir" },
  { title: "Ve y fotografíalo", text: "Camina los senderos, toma fotos y cuenta lo que viste. Lo que se ve, se defiende.", cta: "Ver guía", href: "#guia" },
];

const hashtags = ["#TodosSomosElEspino", "#PulmónVerde", "#SalvemosElEspino", "#ElSalvadorVerde", "#BosqueUrbano"];
const stickerColors = ["bg-[#BEF6AF] text-[#0F172A]", "bg-[#FF6B35] text-white", "bg-[#22D478] text-[#0F172A]", "bg-[#FCD34D] text-[#0F172A]", "bg-[#E8FDDB] text-[#0F172A]"];

export default function MovementSection() {
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState("");

  const copy = (tag: string) => {
    navigator.clipboard?.writeText(tag);
    setCopied(tag);
    setTimeout(() => setCopied(""), 1400);
  };

  const share = (net: "wa" | "x") => {
    const text = "El Espino, el pulmón verde de San Salvador, nos necesita. Firma y comparte: #TodosSomosElEspino";
    const url = net === "wa" ? `https://wa.me/?text=${encodeURIComponent(text)}` : `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener");
  };

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      /* 1. el título se arma con letras que caen como hojas */
      const split = SplitText.create(".mvTitle", { type: "chars,lines", mask: "lines" });
      gsap.from(split.chars, {
        yPercent: () => gsap.utils.random(-260, -120),
        xPercent: () => gsap.utils.random(-80, 80),
        rotation: () => gsap.utils.random(-90, 90),
        opacity: 0,
        stagger: { each: 0.025, from: "random" },
        ease: "back.out(1.6)",
        duration: 1.1,
        scrollTrigger: { trigger: ".mvTitle", start: "top 80%" },
      });

      /* 2. "El Espino" se rellena de verde a medida que bajas */
      gsap.fromTo(".mvFill", { backgroundSize: "0% 100%" }, {
        backgroundSize: "100% 100%", ease: "none",
        scrollTrigger: { trigger: ".mvTitle", start: "top 70%", end: "bottom 20%", scrub: 0.6 },
      });

      /* 3. cada fila: la línea se dibuja, el número rueda y el texto sube desde una máscara */
      gsap.utils.toArray<HTMLElement>(".mvRow").forEach((row) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: "top 85%" } });
        tl.from(row.querySelector(".mvLine"), { scaleX: 0, transformOrigin: "left", duration: 0.9, ease: "expo.inOut" })
          .from(row.querySelector(".mvNum"), { yPercent: 120, rotation: -20, duration: 0.7, ease: "back.out(2)" }, 0.2)
          .from(row.querySelectorAll(".mvRise"), { yPercent: 110, opacity: 0, stagger: 0.08, duration: 0.7, ease: "expo.out" }, 0.3);

        /* el número sigue al puntero dentro de la fila */
        const num = row.querySelector(".mvNum");
        const x = gsap.quickTo(num, "x", { duration: 0.5, ease: "power3" });
        const r = gsap.quickTo(num, "rotation", { duration: 0.5, ease: "power3" });
        row.addEventListener("pointermove", (e) => { const b = row.getBoundingClientRect(); const n = (e.clientX - b.left) / b.width; x(n * 60 - 10); r((n - 0.5) * 24); });
        row.addEventListener("pointerleave", () => { x(0); r(0); });
      });

      /* 4. las hojas del fondo caen y se aceleran con la velocidad del scroll */
      const falls = gsap.utils.toArray<HTMLElement>(".mvLeaf").map((leaf) => {
        const h = root.current!.offsetHeight;
        return gsap.fromTo(leaf,
          { x: gsap.utils.random(0, root.current!.offsetWidth), y: -60, rotation: gsap.utils.random(0, 360), scale: gsap.utils.random(0.5, 1.3) },
          { y: h + 60, x: `+=${gsap.utils.random(-200, 200)}`, rotation: `+=${gsap.utils.random(-360, 360)}`, duration: gsap.utils.random(10, 18), repeat: -1, ease: "none", delay: -gsap.utils.random(0, 18) });
      });
      ScrollTrigger.create({
        trigger: root.current, start: "top bottom", end: "bottom top",
        onUpdate: (self) => { const k = 1 + Math.min(6, Math.abs(self.getVelocity()) / 400); falls.forEach((t) => gsap.to(t, { timeScale: k, duration: 0.2, overwrite: true })); gsap.delayedCall(0.4, () => falls.forEach((t) => gsap.to(t, { timeScale: 1, duration: 1 }))); },
      });

      /* 5. los stickers caen y se pueden arrastrar y lanzar */
      gsap.from(".mvSticker", {
        y: -500, rotation: () => gsap.utils.random(-180, 180), opacity: 0,
        stagger: 0.09, duration: 1.2, ease: "bounce.out",
        scrollTrigger: { trigger: "#compartir", start: "top 85%" },
      });
    });

    Draggable.create(".mvSticker", {
      bounds: ".mvBoard", inertia: true, edgeResistance: 0.7, zIndexBoost: true,
      onPress() { gsap.to(this.target, { scale: 1.12, rotation: 0, duration: 0.2 }); },
      onRelease() { gsap.to(this.target, { scale: 1, rotation: gsap.utils.random(-6, 6), duration: 0.4, ease: "back.out(3)" }); },
      onClick() { copy(this.target.dataset.tag); },
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section id="movimiento" ref={root} className="relative bg-[#0F172A] text-[#E8FDDB] py-24 lg:py-32 overflow-hidden">
      {/* hojas de fondo */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {Array.from({ length: 18 }, (_, i) => (
          <svg key={i} className="mvLeaf absolute left-0 top-0 w-6 h-6 opacity-30" viewBox="0 0 24 24"><path d="M2 22C2 10 10 2 22 2 22 14 14 22 2 22Z" fill={i % 3 ? "#22D478" : "#BEF6AF"} /></svg>
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-8 items-end mb-16 lg:mb-24">
          <h2 className="mvTitle text-[44px] sm:text-[72px] lg:text-[88px] leading-[0.95] [font-family:var(--font-climate)]" style={climate}>
            Todos somos{" "}
            <span
              className="mvFill text-transparent bg-clip-text bg-no-repeat"
              style={{ WebkitTextStroke: "2px #22D478", backgroundImage: "linear-gradient(#22D478,#22D478)", backgroundSize: "0% 100%" }}
            >
              El Espino
            </span>
          </h2>
          <p className="text-lg lg:text-xl text-[#E8FDDB]/70 max-w-md lg:justify-self-end">
            No hace falta ser activista. Hacen falta cuatro cosas que puedes hacer hoy, desde donde estés.
          </p>
        </div>

        <ol>
          {actions.map((a, i) => (
            <li key={a.title} className="mvRow relative">
              <span className="mvLine absolute left-0 right-0 bottom-0 h-px bg-[#E8FDDB]/20" aria-hidden />
              <a
                href={a.href}
                target={a.href.startsWith("http") ? "_blank" : undefined}
                rel={a.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className={`group relative grid grid-cols-[auto_1fr] sm:grid-cols-[130px_1fr_1.2fr_auto] gap-x-6 gap-y-2 items-center py-8 sm:py-10 px-2 overflow-hidden transition-colors duration-300 ${i === 0 ? "hover:text-white" : "hover:text-[#0F172A]"}`}
              >
                <span className={`absolute inset-0 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] ${i === 0 ? "bg-[#FF6B35]" : "bg-[#22D478]"}`} aria-hidden />
                <span className="relative overflow-hidden">
                  <span className={`mvNum inline-block text-[44px] sm:text-[64px] leading-none [font-family:var(--font-climate)] ${i === 0 ? "text-[#FF6B35]" : "text-[#22D478]"} group-hover:text-current transition-colors`} style={climate}>0{i + 1}</span>
                </span>
                <span className="relative overflow-hidden"><h3 className="mvRise text-xl sm:text-2xl font-bold">{a.title}</h3></span>
                <span className="relative overflow-hidden col-span-2 sm:col-span-1"><p className="mvRise text-[#E8FDDB]/60 group-hover:text-current transition-colors">{a.text}</p></span>
                <span className="relative hidden sm:inline-flex items-center gap-1 font-semibold whitespace-nowrap">
                  {a.cta}
                  <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:rotate-45" />
                </span>
              </a>
            </li>
          ))}
        </ol>

        <div id="compartir" className="mt-20 grid lg:grid-cols-[1fr_auto] gap-10 items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#E8FDDB]/50 mb-5">Arrástralos, lánzalos o tócalos para copiarlos</p>
            <div className="mvBoard relative flex flex-wrap gap-3 min-h-40 p-4 -m-4 rounded-2xl border border-dashed border-[#E8FDDB]/10">
              {hashtags.map((tag, i) => (
                <button
                  key={tag}
                  type="button"
                  data-tag={tag}
                  className={`mvSticker h-fit px-4 py-2 rounded-md font-bold cursor-grab active:cursor-grabbing select-none shadow-[3px_3px_0_#0b1120] ${stickerColors[i]}`}
                  style={{ rotate: `${[-3, 2, -1.5, 3, -2][i]}deg` }}
                >
                  {copied === tag ? "¡Copiado!" : tag}
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={() => share("wa")} className="min-h-11 px-6 rounded-full border-2 border-[#E8FDDB]/30 font-semibold hover:border-[#22D478] hover:text-[#22D478] transition-colors">WhatsApp</button>
            <button onClick={() => share("x")} className="min-h-11 px-6 rounded-full border-2 border-[#E8FDDB]/30 font-semibold hover:border-[#22D478] hover:text-[#22D478] transition-colors">X / Twitter</button>
          </div>
        </div>
      </div>
    </section>
  );
}
