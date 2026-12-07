"use client";

import { useRef } from "react";
import { gsap, useGSAP, motionOK, SplitText } from "./gsap";
import { Globe, PlayCircle, Mail, Heart } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(motionOK, () => {
      const q = gsap.utils.selector(root);
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 85%" } });
      tl.from(q(".fLogo"), { rotation: -180, scale: 0, duration: 1.2, ease: "elastic.out(1, 0.5)" })
        .from(q(".fCol > *"), { y: 30, opacity: 0, stagger: 0.05, duration: 0.6, ease: "expo.out" }, 0.1);
      /* el nombre gigante sube letra por letra mientras llegas al final */
      const split = SplitText.create(q(".fGiant"), { type: "chars", mask: "chars" });
      gsap.from(split.chars, { yPercent: 100, stagger: 0.04, ease: "power2.out", scrollTrigger: { trigger: q(".fGiant")[0], start: "top bottom", end: "bottom bottom", scrub: 0.8 } });
      /* los íconos sociales son magnéticos */
      (q(".fSocial") as HTMLElement[]).forEach((a) => {
        const x = gsap.quickTo(a, "x", { duration: 0.3 }), y = gsap.quickTo(a, "y", { duration: 0.3 });
        a.addEventListener("pointermove", (e) => { const b = a.getBoundingClientRect(); x((e.clientX - b.left - b.width / 2) * 0.5); y((e.clientY - b.top - b.height / 2) * 0.5); });
        a.addEventListener("pointerleave", () => { x(0); y(0); });
      });
    });
  }, { scope: root });

  return (
    <footer ref={root} className="relative bg-[#0F172A] border-t border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="fCol">
            <div className="flex items-center mb-4">
              <Image
                className="fLogo"
                src="/logo.svg"
                alt="El Espino"
                width={56}
                height={56}
              />
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Un movimiento ciudadano para proteger el pulmón verde de San Salvador y las futuras generaciones de El Salvador.
            </p>
          </div>

          {/* Links */}
          <div className="fCol">
            <h4 className="text-white font-semibold mb-4">Navegación</h4>
            <ul className="space-y-2">
              {["El Problema", "Impacto", "Movimiento", "Actúa Ahora"].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(" ", "-")}`} className="text-white/60 hover:text-[#22D478] text-sm transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="fCol">
            <h4 className="text-white font-semibold mb-4">Síguenos</h4>
            <div className="flex gap-3 mb-6">
              {[
                { icon: Globe, label: "Instagram", href: "https://instagram.com/somoselespino" },
                { icon: PlayCircle, label: "YouTube", href: "#" },
                { icon: Mail, label: "Email", href: "mailto:somoselespino@gmail.com" },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fSocial w-10 h-10 rounded-full glass flex items-center justify-center text-white/70 hover:text-[#22D478] hover:border-[#22D478] transition-colors"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
            <p className="text-white/60 text-sm">
              📧 somoselespino@gmail.com
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © 2024 Salvemos El Espino. Todos los derechos reservados.
          </p>
          <p className="text-white/40 text-sm flex items-center gap-1">
            Hecho con <Heart className="w-3 h-3 text-[#EF4444] fill-current" /> por la comunidad salvadoreña
          </p>
        </div>
      </div>
      <p className="fGiant select-none text-center leading-[0.8] text-[#22D478] [font-family:var(--font-climate)] text-[17vw] -mb-[2vw]" style={{ fontVariationSettings: "'YEAR' 2030" }} aria-hidden>
        El Espino
      </p>
    </footer>
  );
}
