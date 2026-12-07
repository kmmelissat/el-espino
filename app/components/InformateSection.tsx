"use client";

import { useRef } from "react";
import { gsap, useGSAP, motionOK, riseChars, kicker, tilt } from "./gsap";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

const articles = [
  {
    slug: "/quien-vive-aqui",
    category: "Biodiversidad",
    categoryColor: "#0F8845",
    title: "Quién vive en El Espino",
    excerpt:
      "Torogoces, mapaches, tucanes y árboles centenarios. Un recorrido por los vecinos del bosque que casi nadie conoce, y por qué dependen de que siga en pie.",
    image: "/assets/mapache1.jpg",
    readTime: "8 min",
    tag: "🦜 Fauna y flora",
    featured: true,
  },
  {
    slug: "/cronologia",
    category: "Cronología",
    categoryColor: "#7C3AED",
    title: "Cronología de eventos: cómo llegamos hasta aquí",
    excerpt:
      "De finca cafetalera a pulmón verde de la ciudad. Una línea de tiempo con los momentos que hicieron de El Espino lo que es hoy.",
    image: "/assets/informate/cronologia.jpg",
    readTime: "6 min",
    tag: "📅 Línea de tiempo",
    featured: false,
  },
  {
    slug: "/datos-del-bosque",
    category: "Datos",
    categoryColor: "#0369A1",
    title: "El bosque en números",
    excerpt:
      "91 hectáreas, más de 250 árboles marcados y más de 100 años de historia. Todo lo que necesitas saber sobre el pulmón verde de San Salvador.",
    image: "/assets/ecoparque3.jpeg",
    readTime: "5 min",
    tag: "📊 Cifras",
    featured: false,
  },
];

export default function InformateSection() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(motionOK, () => {
      const q = gsap.utils.selector(ref);
      kicker(q(".iKicker"), ref.current!);
      riseChars(q(".iTitle"), q(".iTitle")[0]);
      gsap.from(q(".iIntro"), { opacity: 0, y: 20, duration: 0.8, scrollTrigger: { trigger: q(".iTitle")[0], start: "top 80%" } });
      /* cada tarjeta: la foto se destapa como persiana y el contenido sube */
      q(".iCard").forEach((card, i) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: "top 85%" } });
        tl.from(card, { y: 80, opacity: 0, duration: 0.9, ease: "expo.out", delay: i * 0.1 })
          .from(card.querySelector(".iPic"), { clipPath: "inset(0 0 100% 0)", duration: 1.2, ease: "expo.inOut" }, 0.1 + i * 0.1)
          .from(card.querySelector(".iPic img"), { scale: 1.6, duration: 1.6, ease: "expo.out" }, 0.1 + i * 0.1)
          .from(card.querySelectorAll(".iBody > *"), { y: 20, opacity: 0, stagger: 0.07, duration: 0.6 }, 0.6 + i * 0.1);
        /* paralaje dentro de la foto */
        gsap.fromTo(card.querySelector(".iPic img"), { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true } });
      });
      const offs = q(".iCard").map((c) => tilt(c as HTMLElement, 5));
      return () => offs.forEach((off) => off());
    });
  }, { scope: ref });

  const [featured, ...rest] = articles;

  return (
    <section id="informate" ref={ref} className="relative py-20 bg-[#F8FAF9] overflow-hidden">
      <div className="max-w-360 mx-auto px-5 sm:px-10 lg:px-16 xl:px-20">

        {/* Header */}
        <div
          className="mb-12"
        >
          <p
            className="iKicker flex items-center gap-3 text-navy/30 text-[10px] font-bold tracking-[0.3em] uppercase mb-5"
          >
            <span className="w-6 h-px bg-green-dark/40" />
            📰 Infórmate
          </p>

          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div className="iTitle">
              <div className="mb-1">
                <h2
                  className="font-display text-5xl sm:text-6xl text-navy leading-none tracking-tight"
                >
                  Lo que necesitas
                </h2>
              </div>
              <div>
                <h2
                  className="font-sans font-black text-4xl sm:text-5xl leading-none tracking-tight text-green-dark"
                >
                  saber.
                </h2>
              </div>
            </div>
            <p
              className="iIntro text-navy/40 text-sm max-w-xs leading-relaxed sm:text-right"
            >
              Historias, datos y una cronología para conocer de verdad El Espino.
            </p>
          </div>
        </div>

        {/* Grid: featured left + two cards right */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">

          {/* Featured card — 3 cols */}
          <a
            href={featured.slug}
            className="iCard lg:col-span-3 group relative flex flex-col rounded-2xl overflow-hidden bg-white border border-navy/6 hover:border-navy/15 hover:shadow-xl transition-all duration-300"
          >
            {/* Image */}
            <div className="iPic relative h-64 sm:h-80 lg:h-105 overflow-hidden">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-transparent" />
              {/* Tag badge */}
              <div className="absolute top-4 left-4">
                <span
                  className="text-[10px] font-black px-3 py-1 rounded-full text-white uppercase tracking-widest"
                  style={{ backgroundColor: featured.categoryColor }}
                >
                  {featured.category}
                </span>
              </div>
              <div className="absolute bottom-4 left-4">
                <span className="text-white/70 text-xs font-medium">{featured.tag}</span>
              </div>
            </div>

            {/* Body */}
            <div className="iBody flex-1 flex flex-col p-6 gap-3">
              <h3 className="font-display text-xl sm:text-2xl text-navy leading-tight group-hover:text-green-dark transition-colors duration-200">
                {featured.title}
              </h3>
              <p className="text-navy/50 text-sm leading-relaxed flex-1">
                {featured.excerpt}
              </p>
              <div className="flex items-center justify-between pt-2 border-t border-navy/6">
                <span className="text-navy/30 text-xs font-medium">{featured.readTime} de lectura</span>
                <span className="inline-flex items-center gap-1 text-green-dark text-xs font-bold group-hover:gap-2 transition-all duration-200">
                  Leer más <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </a>

          {/* Side cards — 2 cols */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            {rest.map((article) => (
              <a
                key={article.slug}
                href={article.slug}
                className="iCard group flex flex-col sm:flex-row lg:flex-col rounded-2xl overflow-hidden bg-white border border-navy/6 hover:border-navy/15 hover:shadow-lg transition-all duration-300"
              >
                {/* Image */}
                <div className="iPic relative h-40 sm:w-44 sm:h-auto lg:w-auto lg:h-40 shrink-0 overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 176px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span
                      className="text-[9px] font-black px-2.5 py-0.5 rounded-full text-white uppercase tracking-widest"
                      style={{ backgroundColor: article.categoryColor }}
                    >
                      {article.category}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="iBody flex flex-col justify-between p-4 gap-2 flex-1">
                  <div>
                    <p className="text-navy/40 text-[10px] font-bold mb-1">{article.tag}</p>
                    <h3 className="font-display text-lg text-navy leading-snug group-hover:text-green-dark transition-colors duration-200">
                      {article.title}
                    </h3>
                    <p className="text-navy/45 text-xs leading-relaxed mt-1.5 line-clamp-2">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-navy/6">
                    <span className="text-navy/30 text-[10px] font-medium">{article.readTime} de lectura</span>
                    <span className="inline-flex items-center gap-1 text-green-dark text-[11px] font-bold group-hover:gap-2 transition-all duration-200">
                      Leer <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
