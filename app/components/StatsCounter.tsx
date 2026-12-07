"use client";

import { useRef } from "react";
import { gsap, useGSAP, motionOK, countUp } from "./gsap";

const stats = [
  {
    value: 55711,
    suffix: " m²",
    label: "Área en riesgo",
    sublabel: "11.71% del total del Parque Bicentenario",
    color: "#EF4444",
  },
  {
    value: 91,
    suffix: " ha",
    label: "Parque Bicentenario",
    sublabel: "área natural protegida por ley desde 2009",
    color: "#22D478",
  },
  {
    value: 250,
    suffix: "+",
    label: "Árboles Marcados",
    sublabel: "algunos de hasta 10 metros de altura",
    color: "#FF6B35",
  },
  {
    value: 25,
    suffix: "%",
    label: "Estimado a Deforestar",
    sublabel: "del área en riesgo podría perderse",
    color: "#BEF6AF",
  },
];

function Counter({ value, suffix, color }: { value: number; suffix: string; color: string }) {
  return (
    <span className="font-display leading-none" style={{ color, fontSize: "clamp(1.6rem, 2.8vw, 2.8rem)" }}>
      <span className="sNum" data-to={value}>{value.toLocaleString("es-SV")}</span>
      <span style={{ fontSize: "clamp(0.9rem, 1.6vw, 1.6rem)" }}>{suffix}</span>
    </span>
  );
}

export default function StatsCounter() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(motionOK, () => {
      const q = gsap.utils.selector(ref);
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 75%" } });
      /* la etiqueta entra, las columnas suben y los números cuentan con un golpe al final */
      tl.from(q(".sKicker"), { opacity: 0, x: -30, duration: 0.6, ease: "power3.out" })
        .from(q(".sStat"), { y: 60, opacity: 0, stagger: 0.12, duration: 0.9, ease: "expo.out" }, 0.1);
      q(".sNum").forEach((el, i) => {
        const to = Number((el as HTMLElement).dataset.to);
        tl.add(countUp(el, to, { duration: 2 }), 0.2 + i * 0.12)
          .fromTo(el.parentElement, { scale: 1 }, { scale: 1.15, yoyo: true, repeat: 1, duration: 0.15, ease: "power2.out" }, 2 + i * 0.12);
      });
      /* el fondo respira: un brillo verde sigue el scroll */
      gsap.fromTo(q(".sGlow"), { xPercent: -60 }, { xPercent: 60, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
    });
  }, { scope: ref });

  return (
    <section ref={ref} data-nav-theme="dark" className="relative bg-navy overflow-hidden">
      {/* Subtle radial glow */}
      <div className="sGlow absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,212,120,0.12)_0%,transparent_55%)] pointer-events-none" />

      {/* Top label */}
      <div className="max-w-360 mx-auto px-5 sm:px-10 lg:px-16 xl:px-20 pt-16 pb-6">
        <p
          className="sKicker flex items-center gap-3 text-white/25 text-[10px] font-bold tracking-[0.3em] uppercase"
        >
          <span className="w-6 h-px bg-green-primary/40" />
          Los números no mienten
        </p>
      </div>

      {/* Stats row */}
      <div className="max-w-360 mx-auto px-5 sm:px-10 lg:px-16 xl:px-20 pb-16">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="sStat py-5 pr-4 lg:pr-0 lg:pl-10 lg:first:pl-0 lg:border-l lg:border-white/8 lg:first:border-l-0 flex flex-col gap-2 group"
            >
              <Counter value={stat.value} suffix={stat.suffix} color={stat.color} />

              <div className="mt-1">
                <p className="text-white font-bold text-sm leading-snug">{stat.label}</p>
                <p className="text-white/35 text-[13px] leading-relaxed mt-0.5">{stat.sublabel}</p>
              </div>

              {/* Animated underline on hover */}
              <div
                className="h-px w-0 group-hover:w-full transition-all duration-500 mt-1"
                style={{ background: `linear-gradient(90deg, ${stat.color}, transparent)` }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom divider line */}
      <div className="h-px bg-white/5 max-w-7xl mx-auto" />
    </section>
  );
}
