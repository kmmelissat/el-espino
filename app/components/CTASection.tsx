"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { PETITION_URL, SIGNATURE_COUNT } from "../constants";

gsap.registerPlugin(ScrollTrigger, SplitText, MotionPathPlugin, useGSAP);

const climate = { fontVariationSettings: "'YEAR' 2030" };
const GOAL = 1_000_000;
const signed = parseFloat(SIGNATURE_COUNT) * (SIGNATURE_COUNT.endsWith("k") ? 1000 : 1);
const pct = Math.max(2, Math.min(100, (signed / GOAL) * 100));

export default function CTASection() {
  const root = useRef<HTMLElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      /* 1. el titular entra enorme y se acomoda mientras bajas; "ahora" se rellena */
      const split = SplitText.create(".ctaTitle .ctaWord", { type: "chars" });
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 85%", end: "top 15%", scrub: 0.8 } })
        .from(split.chars, { yPercent: 140, scaleY: 2.4, transformOrigin: "50% 100%", stagger: 0.03, ease: "power3.out" }, 0)
        .fromTo(".ctaNow", { backgroundSize: "0% 100%" }, { backgroundSize: "100% 100%", ease: "none" }, 0.4);

      /* 2. la barra crece con brotes y el número cuenta */
      const n = { v: 0 };
      const out = root.current!.querySelector(".ctaCount")!;
      gsap.timeline({ scrollTrigger: { trigger: ".ctaBar", start: "top 85%" } })
        .fromTo(".ctaFillBar", { width: "0%" }, { width: `${pct}%`, duration: 2, ease: "expo.inOut" }, 0)
        .to(n, { v: signed, duration: 2, ease: "expo.inOut", onUpdate: () => { out.textContent = Math.round(n.v / 1000) + "k"; } }, 0)
        .from(".ctaSprout", { scale: 0, transformOrigin: "50% 100%", stagger: 0.12, duration: 0.5, ease: "back.out(3)" }, 1.2);

      /* 3. el botón: entra rebotando y es magnético */
      const btn = root.current!.querySelector<HTMLElement>(".ctaBtn")!;
      gsap.from(btn, { scale: 0, rotation: -12, duration: 0.9, ease: "elastic.out(1, 0.5)", scrollTrigger: { trigger: btn, start: "top 90%" } });
      const bx = gsap.quickTo(btn, "x", { duration: 0.4, ease: "power3" }), by = gsap.quickTo(btn, "y", { duration: 0.4, ease: "power3" });
      const pull = (e: PointerEvent) => { const b = btn.getBoundingClientRect(); bx((e.clientX - b.left - b.width / 2) * 0.35); by((e.clientY - b.top - b.height / 2) * 0.35); };
      const free = () => { bx(0); by(0); };
      btn.addEventListener("pointermove", pull); btn.addEventListener("pointerleave", free);

      /* 4. la postal llega volando en curva y el sello cae de golpe */
      gsap.timeline({ scrollTrigger: { trigger: card.current, start: "top 85%" } })
        .from(card.current, { duration: 1.4, ease: "power2.out", opacity: 0, motionPath: { path: [{ x: 500, y: -300, rotation: 40 }, { x: 200, y: -380, rotation: 20 }, { x: 0, y: 0, rotation: 0 }], curviness: 1.5 } })
        .from(".ctaStamp", { scale: 4, opacity: 0, rotation: -40, duration: 0.45, ease: "back.out(2.5)" }, "-=0.2")
        .to(card.current, { keyframes: [{ x: -6 }, { x: 5 }, { x: -2 }, { x: 0 }], duration: 0.25 }, "<0.25");

      return () => { btn.removeEventListener("pointermove", pull); btn.removeEventListener("pointerleave", free); };
    });
    return () => mm.revert();
  }, { scope: root });

  /* al suscribirse, la postal sale volando y vuelve con el gracias */
  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setSubmitted(true); setEmail(""); return; }
    gsap.timeline()
      .to(card.current, { rotationY: 90, scale: 0.8, duration: 0.35, ease: "power2.in", onComplete: () => { setSubmitted(true); setEmail(""); } })
      .to(card.current, { rotationY: 0, scale: 1, duration: 0.6, ease: "back.out(2)" });
  };

  return (
    <section id="actua" ref={root} className="relative bg-[#E8FDDB] text-[#0F172A] py-24 lg:py-32 overflow-hidden [perspective:1200px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.3fr_1fr] gap-16 items-center">
        <div>
          <h2 className="ctaTitle text-[48px] sm:text-[80px] lg:text-[104px] leading-[0.9] [font-family:var(--font-climate)]" style={climate}>
            <span className="ctaWord block overflow-hidden pb-2">El momento</span>
            <span className="ctaWord inline-block overflow-hidden pb-2">es</span>{" "}
            <span
              className="ctaNow ctaWord inline-block overflow-hidden pb-2 text-transparent bg-clip-text bg-no-repeat"
              style={{ WebkitTextStroke: "2px #0F172A", backgroundImage: "linear-gradient(#FF6B35,#FF6B35)", backgroundSize: "0% 100%" }}
            >
              ahora
            </span>
          </h2>

          <div className="ctaBar mt-12 max-w-lg">
            <div className="flex items-baseline justify-between mb-3">
              <span className="ctaCount text-[36px] leading-none [font-family:var(--font-climate)]" style={climate}>{SIGNATURE_COUNT}</span>
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#0F172A]/50">meta: 1,000,000</span>
            </div>
            <div className="relative h-4 rounded-full bg-[#0F172A]/10">
              <div className="ctaFillBar relative h-full rounded-full bg-[#22D478]" style={{ width: `${pct}%` }}>
                {/* brotes que salen de la punta de la barra */}
                <svg className="absolute -right-2 bottom-3 w-10 h-10 overflow-visible" viewBox="0 0 40 40" aria-hidden>
                  <path className="ctaSprout" d="M20 40V18" stroke="#0F8845" strokeWidth="3" strokeLinecap="round" />
                  <path className="ctaSprout" d="M20 24C10 24 6 16 6 10c8 0 14 4 14 14Z" fill="#22D478" />
                  <path className="ctaSprout" d="M20 20c0-9 6-14 14-14 0 7-4 14-14 14Z" fill="#1BA961" />
                </svg>
              </div>
            </div>
            <p className="mt-3 text-[#0F172A]/60">Faltan {(GOAL - signed).toLocaleString("en-US")} firmas. La tuya cuenta.</p>
          </div>

          <a
            href={PETITION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="ctaBtn mt-10 inline-flex items-center gap-3 min-h-16 px-9 rounded-full bg-[#FF6B35] text-white font-bold text-xl shadow-[6px_6px_0_#0F172A] hover:shadow-[2px_2px_0_#0F172A] transition-shadow"
          >
            Firmar la petición <ArrowUpRight className="w-6 h-6" />
          </a>
        </div>

        <div ref={card} className="relative bg-white rounded-lg p-8 pt-10 shadow-[0_30px_60px_-25px_rgba(15,23,42,0.4)] -rotate-2">
          <div className="absolute inset-3 rounded border-2 border-dashed border-[#0F172A]/10 pointer-events-none" aria-hidden />
          <div className="ctaStamp absolute -top-5 right-6 w-20 h-24 bg-[#22D478] rotate-6 grid place-items-center text-[#0F172A] shadow-md [clip-path:polygon(0_6%,6%_0,12%_6%,18%_0,24%_6%,30%_0,36%_6%,42%_0,48%_6%,54%_0,60%_6%,66%_0,72%_6%,78%_0,84%_6%,90%_0,96%_6%,100%_0,100%_100%,0_100%)]" aria-hidden>
            <span className="text-3xl leading-none [font-family:var(--font-climate)]" style={climate}>SV</span>
          </div>
          <p className="relative text-xs font-bold tracking-[0.2em] uppercase text-[#0F172A]/50">Correo del bosque</p>
          <h3 className="relative mt-2 text-2xl font-bold max-w-[14ch]">Te escribimos cuando pase algo importante.</h3>
          <p className="relative mt-2 text-[#0F172A]/60">Sin spam. Solo El Espino.</p>

          {submitted ? (
            <p className="relative mt-8 py-3 text-xl font-bold text-[#0F8845]">Listo, ya estás en la lista. Gracias por sumarte 🌱</p>
          ) : (
            <form onSubmit={handleSubmit} className="relative mt-8 flex flex-col gap-3">
              <label htmlFor="cta-email" className="sr-only">Correo electrónico</label>
              <input
                id="cta-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@correo.com"
                required
                className="min-h-12 px-1 bg-transparent border-b-2 border-[#0F172A]/20 focus:border-[#0F172A] outline-none text-lg placeholder:text-[#0F172A]/30 transition-colors"
              />
              <button type="submit" className="mt-3 min-h-12 rounded-full bg-[#0F172A] text-[#E8FDDB] font-bold hover:bg-[#0F8845] transition-colors">
                Suscribirme
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
