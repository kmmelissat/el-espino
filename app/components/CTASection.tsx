"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PETITION_URL, SIGNATURE_COUNT } from "../constants";

const climate = { fontVariationSettings: "'YEAR' 2030" };
const GOAL = 1_000_000;
const signed = parseFloat(SIGNATURE_COUNT) * (SIGNATURE_COUNT.endsWith("k") ? 1000 : 1);

export default function CTASection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const pct = Math.max(2, Math.min(100, (signed / GOAL) * 100));

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (email) { setSubmitted(true); setEmail(""); }
  };

  return (
    <section id="actua" ref={ref} className="relative bg-[#E8FDDB] text-[#0F172A] py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.3fr_1fr] gap-16 items-center">
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-[48px] sm:text-[80px] lg:text-[96px] leading-[0.88] [font-family:var(--font-climate)]"
            style={climate}
          >
            El momento<br />es{" "}
            <span className="text-transparent" style={{ WebkitTextStroke: "2px #0F172A" }}>ahora</span>
          </motion.h2>

          {/* Meta de firmas: una barra real, no un adorno */}
          <div className="mt-12 max-w-lg">
            <div className="flex items-baseline justify-between mb-3">
              <span className="text-[32px] leading-none [font-family:var(--font-climate)]" style={climate}>{SIGNATURE_COUNT}</span>
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#0F172A]/50">meta: 1,000,000</span>
            </div>
            <div className="h-4 rounded-full bg-[#0F172A]/10 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={inView ? { width: `${pct}%` } : {}}
                transition={{ duration: 1.6, delay: 0.4, ease: [0.7, 0, 0.2, 1] }}
                className="h-full rounded-full bg-[#22D478]"
              />
            </div>
            <p className="mt-3 text-[#0F172A]/60">Faltan {(GOAL - signed).toLocaleString("en-US")} firmas. La tuya cuenta.</p>
          </div>

          <motion.a
            href={PETITION_URL}
            target="_blank"
            rel="noopener noreferrer"
            whileTap={{ scale: 0.97 }}
            className="mt-10 inline-flex items-center gap-3 min-h-16 px-9 rounded-full bg-[#FF6B35] text-white font-bold text-xl shadow-[6px_6px_0_#0F172A] hover:shadow-[3px_3px_0_#0F172A] hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
          >
            Firmar la petición <ArrowUpRight className="w-6 h-6" />
          </motion.a>
        </div>

        {/* Suscripción como postal con sello */}
        <motion.div
          initial={{ opacity: 0, rotate: 6, y: 40 }}
          animate={inView ? { opacity: 1, rotate: -2, y: 0 } : {}}
          transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.3 }}
          className="relative bg-white rounded-lg p-8 pt-10 shadow-[0_30px_60px_-25px_rgba(15,23,42,0.4)]"
        >
          <div className="absolute inset-3 rounded border-2 border-dashed border-[#0F172A]/10 pointer-events-none" aria-hidden />
          <div className="absolute -top-5 right-6 w-20 h-24 bg-[#22D478] rotate-6 grid place-items-center text-[#0F172A] shadow-md [clip-path:polygon(0_6%,6%_0,12%_6%,18%_0,24%_6%,30%_0,36%_6%,42%_0,48%_6%,54%_0,60%_6%,66%_0,72%_6%,78%_0,84%_6%,90%_0,96%_6%,100%_0,100%_100%,0_100%)]" aria-hidden>
            <span className="text-3xl leading-none [font-family:var(--font-climate)]" style={climate}>SV</span>
          </div>
          <p className="relative text-xs font-bold tracking-[0.2em] uppercase text-[#0F172A]/50">Correo del bosque</p>
          <h3 className="relative mt-2 text-2xl font-bold max-w-[14ch]">Te escribimos cuando pase algo importante.</h3>
          <p className="relative mt-2 text-[#0F172A]/60">Sin spam. Solo El Espino.</p>

          {submitted ? (
            <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="relative mt-8 py-3 font-bold text-[#0F8845]">
              Listo, ya estás en la lista. Gracias por sumarte.
            </motion.p>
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
        </motion.div>
      </div>
    </section>
  );
}
