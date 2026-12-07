"use client";

import { useEffect, useRef } from "react";
import { gsap, useGSAP, motionOK, riseChars, kicker } from "./gsap";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Script from "next/script";

// ── Agregar más reels aquí ──────────────────────────────────
const reels = [
  "https://www.instagram.com/reel/DW7MKp7jog8/",
  "https://www.instagram.com/reel/DYnnf1ZAMU5/",
  "https://www.instagram.com/reel/DYnbP-khjDk/",
  "https://www.instagram.com/reel/DYm9Iemg-4B/",
  "https://www.instagram.com/reel/DYmimztT_Zk/",
  "https://www.instagram.com/reel/DYlcqolCAjR/",
  "https://www.instagram.com/reel/DYlFWnDN7rq/",
];
// ────────────────────────────────────────────────────────────

const CARD_WIDTH = 340;
const SCROLL_AMOUNT = CARD_WIDTH + 16;

export default function VocesSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(motionOK, () => {
      const q = gsap.utils.selector(root);
      kicker(q(".vKicker"), root.current!);
      riseChars(q(".vTitle"), q(".vTitle")[0]);
      gsap.from(q(".vBar"), { scaleY: 0, transformOrigin: "top", duration: 0.8, ease: "expo.out", scrollTrigger: { trigger: q(".vBar")[0], start: "top 85%" } });
      gsap.from(q(".vDesc"), { opacity: 0, x: -20, duration: 0.8, delay: 0.2, scrollTrigger: { trigger: q(".vBar")[0], start: "top 85%" } });
      /* los reels llegan como cartas repartidas en 3D */
      gsap.from(q(".vCard"), {
        rotationY: -70, rotationZ: () => gsap.utils.random(-8, 8), x: 200, opacity: 0, transformPerspective: 1000, transformOrigin: "0% 50%",
        stagger: 0.1, duration: 1.1, ease: "expo.out",
        scrollTrigger: { trigger: scrollRef.current, start: "top 85%" },
      });
      /* las flechas laten para invitar a deslizar */
      gsap.to(q(".vArrowR"), { x: 6, duration: 0.6, yoyo: true, repeat: -1, ease: "sine.inOut" });
    });
  }, { scope: root });

  const processEmbeds = () => {
    const w = window as Window & { instgrm?: { Embeds: { process: () => void } } };
    if (typeof window !== "undefined" && w.instgrm) {
      w.instgrm.Embeds.process();
    }
  };

  useEffect(() => {
    processEmbeds();
  }, []);

  const scroll = (dir: "left" | "right") => {
    scrollRef.current?.scrollBy({
      left: dir === "right" ? SCROLL_AMOUNT : -SCROLL_AMOUNT,
      behavior: "smooth",
    });
  };

  return (
    <section ref={root} data-nav-theme="dark" className="relative py-24 bg-navy overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(34,212,120,0.05)_0%,transparent_60%)]" />

      <div className="relative z-10">
        {/* Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={headerRef} className="mb-10 overflow-hidden">
            {/* Label */}
            <p
              className="vKicker flex items-center gap-3 text-white/30 text-[10px] font-bold tracking-[0.3em] uppercase mb-6"
            >
              <span className="w-8 h-px bg-green-primary/50" />
              🎙️ Voces que se suman
            </p>

            {/* Big display title */}
            <div className="vTitle">
            <div className="mb-2">
              <h2
                className="font-display text-6xl sm:text-4xl md:text-6xl text-white leading-none tracking-tight"
              >
                Influencers
              </h2>
            </div>
            <div className="mb-6">
              <h2
                className="font-sans font-black text-4xl sm:text-5xl md:text-6xl leading-none tracking-tight text-green-primary"
              >
                &amp; organizaciones
              </h2>
            </div>
            </div>

            {/* Description with accent bar */}
            <div
              className="flex items-start gap-4"
            >
              <div className="vBar w-0.5 h-10 bg-green-primary rounded-full shrink-0 mt-0.5" />
              <div className="vDesc">
                <p className="font-display text-lg text-white leading-snug">alzando la voz</p>
                <p className="text-white/40 text-sm leading-relaxed">
                  Personas y colectivos hablando sobre la amenaza al bosque El Espino.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel wrapper — arrows sit on the sides */}
        <div className="relative">
          {/* Left arrow */}
          <button
            onClick={() => scroll("left")}
            aria-label="Anterior"
            className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full items-center justify-center text-white transition-all duration-200 hover:scale-110 active:scale-95"
            style={{
              background: "rgba(255,255,255,0.08)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              border: "1px solid rgba(255,255,255,0.15)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
            }}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Right arrow */}
          <button
            onClick={() => scroll("right")}
            aria-label="Siguiente"
            className="vArrowR hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full items-center justify-center text-white transition-all duration-200 hover:scale-110 active:scale-95"
            style={{
              background: "rgba(255,255,255,0.08)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              border: "1px solid rgba(255,255,255,0.15)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
            }}
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-4 w-20 bg-linear-to-r from-navy to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-4 w-20 bg-linear-to-l from-navy to-transparent z-10 pointer-events-none" />

          {/* Scrollable track */}
          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto pb-4 px-16"
            style={{
              scrollSnapType: "x mandatory",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {reels.map((url) => (
              <div
                key={url}
                className="vCard shrink-0 rounded-2xl overflow-hidden border border-white/10 bg-[#111827] shadow-xl"
                style={{ width: CARD_WIDTH, scrollSnapAlign: "start" }}
              >
                <blockquote
                  className="instagram-media"
                  data-instgrm-permalink={`${url}?utm_source=ig_embed&utm_campaign=loading`}
                  data-instgrm-version="14"
                  style={{ maxWidth: "100%", minWidth: 280, width: "100%", margin: 0 }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <Script
        src="https://www.instagram.com/embed.js"
        strategy="afterInteractive"
        onLoad={processEmbeds}
      />
    </section>
  );
}
