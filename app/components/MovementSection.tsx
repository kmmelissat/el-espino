"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PETITION_URL } from "../constants";

const climate = { fontVariationSettings: "'YEAR' 2030" };

const actions = [
  { title: "Firma la petición", text: "Cada nombre en Change.org es presión que no se puede ignorar.", cta: "Firmar", href: PETITION_URL },
  { title: "Haz ruido", text: "Sube una historia con #TodosSomosElEspino. Que nadie diga que no sabía.", cta: "Compartir", href: "#compartir" },
  { title: "Escríbele a tu alcaldía", text: "Un correo, una llamada. Los representantes leen más de lo que crees.", cta: "Cómo hacerlo", href: "#como" },
  { title: "Ve y fotografíalo", text: "Camina los senderos, toma fotos y cuenta lo que viste. Lo que se ve, se defiende.", cta: "Ver guía", href: "#guia" },
];

const hashtags = ["#TodosSomosElEspino", "#NoAlCIFCO", "#SalvemosElEspino", "#ElSalvadorVerde", "#BosqueUrbano"];

export default function MovementSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [copied, setCopied] = useState("");

  const copy = (tag: string) => {
    navigator.clipboard?.writeText(tag);
    setCopied(tag);
    setTimeout(() => setCopied(""), 1400);
  };

  const share = (net: "wa" | "x") => {
    const text = "El Espino, el pulmón verde de San Salvador, está en peligro. Firma y comparte: #TodosSomosElEspino #NoAlCIFCO";
    const url = net === "wa" ? `https://wa.me/?text=${encodeURIComponent(text)}` : `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener");
  };

  return (
    <section id="movimiento" ref={ref} className="relative bg-[#0F172A] text-[#E8FDDB] py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Título editorial, alineado a la izquierda como el hero */}
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-8 items-end mb-16 lg:mb-24">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-[44px] sm:text-[72px] lg:text-[88px] leading-[0.9] [font-family:var(--font-climate)]"
            style={climate}
          >
            Todos<br />somos<br />
            <span className="text-transparent" style={{ WebkitTextStroke: "2px #22D478" }}>El Espino</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="text-lg lg:text-xl text-[#E8FDDB]/70 max-w-md lg:justify-self-end"
          >
            No hace falta ser activista. Hacen falta cuatro cosas que puedes hacer hoy, desde donde estés.
          </motion.p>
        </div>

        {/* Acciones como lista numerada, no como tarjetas */}
        <ol className="border-t border-[#E8FDDB]/15">
          {actions.map((a, i) => (
            <motion.li
              key={a.title}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              className="border-b border-[#E8FDDB]/15"
            >
              <a
                href={a.href}
                target={a.href.startsWith("http") ? "_blank" : undefined}
                rel={a.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className={`group relative grid grid-cols-[auto_1fr] sm:grid-cols-[110px_1fr_1.2fr_auto] gap-x-6 gap-y-2 items-center py-7 sm:py-9 px-2 overflow-hidden transition-colors duration-300 ${i === 0 ? "hover:text-white" : "hover:text-[#0F172A]"}`}
              >
                <span className={`absolute inset-0 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] ${i === 0 ? "bg-[#FF6B35]" : "bg-[#22D478]"}`} aria-hidden />
                <span className={`relative text-[40px] sm:text-[56px] leading-none [font-family:var(--font-climate)] ${i === 0 ? "text-[#FF6B35]" : "text-[#22D478]"} group-hover:text-current transition-colors`} style={climate}>
                  0{i + 1}
                </span>
                <h3 className="relative text-xl sm:text-2xl font-bold">{a.title}</h3>
                <p className="relative col-span-2 sm:col-span-1 text-[#E8FDDB]/60 group-hover:text-current transition-colors">{a.text}</p>
                <span className="relative hidden sm:inline-flex items-center gap-1 font-semibold whitespace-nowrap">
                  {a.cta}
                  <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </a>
            </motion.li>
          ))}
        </ol>

        {/* Hashtags como stickers pegados, se copian al tocarlos */}
        <div id="compartir" className="mt-20 grid lg:grid-cols-[1fr_auto] gap-10 items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#E8FDDB]/50 mb-5">Toca uno para copiarlo</p>
            <div className="flex flex-wrap gap-3">
              {hashtags.map((tag, i) => (
                <motion.button
                  key={tag}
                  type="button"
                  onClick={() => copy(tag)}
                  initial={{ opacity: 0, scale: 0.6, rotate: 0 }}
                  animate={inView ? { opacity: 1, scale: 1, rotate: [-3, 2, -1.5, 3, -2][i] } : {}}
                  transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.6 + i * 0.07 }}
                  whileHover={{ rotate: 0, scale: 1.06 }}
                  className={`px-4 py-2 rounded-md font-bold shadow-[3px_3px_0_#0b1120] ${["bg-[#BEF6AF] text-[#0F172A]", "bg-[#FF6B35] text-white", "bg-[#22D478] text-[#0F172A]", "bg-[#FCD34D] text-[#0F172A]", "bg-[#E8FDDB] text-[#0F172A]"][i]}`}
                >
                  {copied === tag ? "¡Copiado!" : tag}
                </motion.button>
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
