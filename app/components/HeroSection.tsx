"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP, motionOK, countUp, tilt } from "./gsap";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { PETITION_URL, SIGNATURE_COUNT } from "@/app/constants";

const marqueeWords = [
  "REFORESTACIÓN",
  "CONSERVACIÓN",
  "BIODIVERSIDAD",
  "ACCIÓN",
  "EL ESPINO",
  "VIDA",
  "BOSQUE",
  "FUTURO",
  "NATURALEZA",
  "DEFENSA",
];

export default function HeroSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(motionOK, () => {
      const q = gsap.utils.selector(root);
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

      /* 1. el titular: letras que brotan desde abajo como plantas */
      const split = SplitText.create(q(".hTitle .hLine"), { type: "chars", mask: "chars" });
      tl.from(split.chars, { yPercent: 110, scaleY: 1.8, transformOrigin: "50% 100%", stagger: 0.03, duration: 1 }, 0.2)
        .from(q(".hTree"), { scale: 0, rotation: -40, transformOrigin: "50% 100%", duration: 1, ease: "elastic.out(1, 0.45)" }, 0.9)
        .from(q(".hVerde"), { yPercent: 110, duration: 1 }, 0.75)
        .fromTo(q(".hVerde"), { backgroundSize: "0% 100%" }, { backgroundSize: "100% 100%", duration: 1.2, ease: "power2.inOut" }, 1.2)
        .from(q(".hKicker"), { opacity: 0, y: 16, duration: 0.7 }, 0)
        .from(q(".hAvatars > *"), { scale: 0, x: -20, stagger: 0.08, duration: 0.7, ease: "back.out(2.5)" }, 0.4)
        .from(q(".hBtns > *"), { y: 40, opacity: 0, stagger: 0.1, duration: 0.8, ease: "back.out(1.8)" }, 1)
        .add(() => { q(".hCount").forEach((el) => countUp(el, 185, { suffix: "k", duration: 2 })); }, 0.5);

      /* 2. el mosaico: cada foto se destapa con máscara y la imagen se acomoda */
      q(".hTile").forEach((tile, i) => {
        const dirs = ["inset(100% 0 0 0)", "inset(0 0 0 100%)", "inset(0 100% 0 0)", "inset(0 0 100% 0)"];
        tl.fromTo(tile, { clipPath: dirs[i % 4] }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut" }, 0.3 + i * 0.12);
        const img = tile.querySelector("img");
        if (img) tl.from(img, { scale: 1.5, duration: 1.8 }, 0.3 + i * 0.12);
      });
      q(".hNum").forEach((el) => tl.add(() => countUp(el, 91, { duration: 1.8 }), 1));

      /* 3. paralaje: al bajar, cada foto viaja a su propio ritmo */
      q(".hMosaic .hTile").forEach((tile, i) => {
        gsap.to(tile, { yPercent: [-12, -28, 10, -20, -6][i % 5], ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
      });
      gsap.to(q(".hTitle"), { yPercent: 30, opacity: 0.2, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });

      /* 4. el mosaico se inclina con el puntero */
      const offs = q(".hMosaic").map((m) => tilt(m, 4));

      /* 5. el ticker cambia de dirección y velocidad según cómo hagas scroll */
      const loop = gsap.to(q(".hTicker"), { xPercent: -50, duration: 25, ease: "none", repeat: -1 });
      ScrollTrigger.create({
        onUpdate: (self) => {
          const v = self.getVelocity();
          gsap.to(loop, { timeScale: (self.direction === 1 ? 1 : -1) * (1 + Math.min(5, Math.abs(v) / 300)), duration: 0.3, overwrite: true });
          gsap.to(loop, { timeScale: self.direction === 1 ? 1 : -1, duration: 1.2, delay: 0.3 });
          gsap.to(q(".hTickerWrap"), { skewX: gsap.utils.clamp(-8, 8, v / -200), duration: 0.3, overwrite: true });
        },
      });
      return () => offs.forEach((off) => off());
    });
  }, { scope: root });

  return (
    <section ref={root} className="relative lg:min-h-screen bg-green-extra-light flex flex-col overflow-hidden">
      {/* Main content area */}
      <div className="flex-1 flex flex-col lg:flex-row items-stretch gap-5 lg:gap-10 px-5 sm:px-10 lg:px-16 xl:px-20 pt-20 sm:pt-24 lg:pt-28 pb-4 lg:pb-8 max-w-360 mx-auto w-full">

{/* ── LEFT SIDE (40%) ── */}
        <div className="w-full lg:w-[40%] flex flex-col justify-between gap-6 lg:gap-0 order-2 lg:order-1">

          {/* 1. Small caps header — desktop only */}
          <p
            className="hKicker hidden lg:block text-navy/50 text-[11px] font-bold tracking-[0.2em] uppercase leading-relaxed"
          >
            SOMOS UN MOVIMIENTO<br />
            DE AMANTES DE LA NATURALEZA<br />
            UNIDOS POR UNA CAUSA COMÚN
          </p>

          {/* 2. Community stats + pills */}
          <div className="flex flex-col gap-5">
            {/* Avatars + number */}
            <div
              className="flex items-center gap-4"
            >
              <div className="hAvatars flex -space-x-3">
                <div className="w-11 h-11 rounded-full border-[3px] border-[#E8FDDB] overflow-hidden ring-0">
                  <Image
                    src="/assets/torogoz.jpeg"
                    alt="Torogoz"
                    width={44}
                    height={44}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-11 h-11 rounded-full border-[3px] border-[#E8FDDB] bg-[#22D478] flex items-center justify-center text-lg">
                  🌿
                </div>
                <div className="w-11 h-11 rounded-full border-[3px] border-[#E8FDDB] overflow-hidden">
                  <Image
                    src="/assets/mapache1.jpg"
                    alt="Mapache"
                    width={44}
                    height={44}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div>
                <p className="text-[42px] font-black text-[#0F172A] leading-none">
                  <span className="hCount">{SIGNATURE_COUNT}</span><span className="text-green-primary">+</span>
                </p>
                <p className="text-[#0F172A]/45 text-[10px] font-bold tracking-[0.18em] uppercase mt-1">
                  PERSONAS UNIDAS
                </p>
              </div>
            </div>

          </div>

          {/* 3. Main heading */}
          <h1
            className="hTitle text-[36px] sm:text-[56px] lg:text-[52px] xl:text-[64px] font-regular text-[#0F172A] leading-[0.92] [font-family:var(--font-climate)]"
            style={{ fontVariationSettings: "'YEAR' 2030" }}
          >
            <span className="hLine block">Salvemos</span>
            <span className="hLine inline-block">El Espino</span>{" "}
            <span className="hTree inline-block" style={{ fontStyle: "normal" }}>
              🌳
            </span>
            <span className="hLine block">el Pulmón</span>
            <span className="block overflow-hidden"><span
              className="hVerde inline-block text-transparent bg-clip-text bg-no-repeat"
              style={{ WebkitTextStroke: "2px #0F172A", backgroundImage: "linear-gradient(#22D478,#22D478)", backgroundSize: "100% 100%" }}
            >
              Verde
            </span></span>
          </h1>

          {/* 4. CTA Buttons */}
          <div
            className="hBtns flex flex-col sm:flex-row gap-3"
          >
            <a
              href={PETITION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-orange-vibrant text-white font-black text-sm hover:bg-[#d4511f] transition-all duration-200 shadow-lg shadow-orange-200 pulse-btn"
            >
              ✍️ Firma la Petición
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="#problema"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border-2 border-[#0F172A]/20 text-[#0F172A] font-semibold text-sm hover:border-[#22D478] hover:text-[#1BA961] transition-all duration-200"
            >
              Conoce el Problema
            </a>
          </div>
        </div>

        {/* ── RIGHT SIDE (60%) — mosaic grid ── */}
        <div
          className="w-full lg:w-[60%] h-80 lg:h-auto lg:min-h-[clamp(480px,65vh,700px)] order-1 lg:order-2"
        >
          {/* mobile: 2-col simplified / desktop: full mosaic */}
          <div
            className="hMosaicM w-full h-full grid gap-3 lg:hidden"
            style={{
              gridTemplateColumns: "1fr 1fr",
              gridTemplateRows: "1.4fr 1fr",
              gridTemplateAreas: `"main main" "eco3 stat"`,
            }}
          >
            <div
              className="hTile relative rounded-2xl overflow-hidden"
              style={{ gridArea: "main" }}
            >
              <Image src="/assets/ecoparque2.jpg" alt="Bosque El Espino" fill sizes="100vw" className="object-cover" priority />
              <div className="absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3">
                <span className="bg-green-primary text-navy text-[10px] font-black px-2.5 py-1 rounded-full tracking-wide uppercase">
                  Ecoparque El Espino
                </span>
              </div>
            </div>
            <div
              className="hTile relative rounded-2xl overflow-hidden"
              style={{ gridArea: "eco3" }}
            >
              <Image src="/assets/ecoparque3.jpeg" alt="Panorámica El Espino" fill sizes="50vw" className="object-cover" />
            </div>
            <div
              className="hTile rounded-2xl bg-green-primary flex flex-col items-center justify-center gap-1 text-center px-2"
              style={{ gridArea: "stat" }}
            >
              <span className="text-[38px] font-black text-navy leading-none [font-family:var(--font-climate)]" style={{ fontVariationSettings: "'YEAR' 2030" }}><span className="hNum">91</span></span>
              <span className="text-navy/70 text-[9px] font-bold tracking-widest uppercase leading-tight">Hectáreas<br />de Bosque</span>
            </div>
          </div>

          {/* desktop: full 3-col mosaic */}
          <div
            className="hMosaic w-full h-full hidden lg:grid gap-3"
            style={{
              gridTemplateColumns: "1.4fr 0.65fr 1fr",
              gridTemplateRows: "1.6fr 1fr",
              gridTemplateAreas: `"main main side-t" "eco3 stat side-b"`,
            }}
          >
            {/* ecoparque2 — celda principal (grande) */}
            <div
              className="hTile relative rounded-2xl overflow-hidden group"
              style={{ gridArea: "main" }}
            >
              <Image
                src="/assets/ecoparque2.jpg"
                alt="Bosque El Espino"
                fill
                sizes="(max-width: 1024px) 0px, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent" />
              {/* label bottom-left */}
              <div className="absolute bottom-4 left-4 flex items-center gap-2">
                <span className="bg-green-primary text-navy text-[10px] font-black px-2.5 py-1 rounded-full tracking-wide uppercase">
                  Ecoparque El Espino
                </span>
              </div>
            </div>

            {/* torogoz — arriba derecha */}
            <div
              className="hTile relative rounded-2xl overflow-hidden group"
              style={{ gridArea: "side-t" }}
            >
              <Image
                src="/assets/torogoz.jpeg"
                alt="Torogoz, ave nacional de El Salvador"
                fill
                sizes="(max-width: 1024px) 0px, 20vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3">
                <p className="text-white font-black text-xs leading-tight">Torogoz</p>
                <p className="text-white/60 text-[9px]">Ave Nacional</p>
              </div>
              {/* red alert dot */}
              <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/40 backdrop-blur-sm rounded-full px-2 py-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-red-alert animate-pulse" />
                <span className="text-white text-[8px] font-semibold">En peligro</span>
              </div>
            </div>

            {/* ecoparque3 — abajo izquierda */}
            <div
              className="hTile relative rounded-2xl overflow-hidden group"
              style={{ gridArea: "eco3" }}
            >
              <Image
                src="/assets/ecoparque3.jpeg"
                alt="Panorámica El Espino"
                fill
                sizes="(max-width: 1024px) 0px, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            {/* stat card — abajo centro */}
            <div
              className="hTile rounded-2xl bg-green-primary flex flex-col items-center justify-center gap-1 text-center px-2"
              style={{ gridArea: "stat" }}
            >
              <span className="text-[42px] font-black text-navy leading-none [font-family:var(--font-climate)]" style={{ fontVariationSettings: "'YEAR' 2030" }}>
                <span className="hNum">91</span>
              </span>
              <span className="text-navy/70 text-[10px] font-bold tracking-widest uppercase leading-tight">
                Hectáreas<br />de Bosque
              </span>
            </div>

            {/* mapache — abajo derecha */}
            <div
              className="hTile relative rounded-2xl overflow-hidden group"
              style={{ gridArea: "side-b" }}
            >
              <Image
                src="/assets/mapache1.jpg"
                alt="Mapache, fauna de El Espino"
                fill
                sizes="(max-width: 1024px) 0px, 20vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3">
                <p className="text-white font-black text-xs">Mapache</p>
                <p className="text-white/60 text-[9px]">Fauna nativa</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── BOTTOM MARQUEE TICKER ── */}
      <div className="w-full bg-[#0F172A] py-4 overflow-hidden mt-4">
        <div className="hTickerWrap flex">
          <div
            className="hTicker flex gap-0 shrink-0"
          >
            {[...marqueeWords, ...marqueeWords].map((word, i) => (
              <span key={i} className="flex items-center">
                <span className="text-white font-black text-xs tracking-[0.22em] px-5 whitespace-nowrap [font-family:var(--font-climate)]">
                  {word}
                </span>
                <span className="text-[#22D478] text-xs">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
