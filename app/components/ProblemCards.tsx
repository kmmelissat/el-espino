"use client";

import { useRef } from "react";
import { gsap, useGSAP, motionOK, riseChars, kicker } from "./gsap";
import { ArrowUpRight } from "lucide-react";
import { PETITION_URL, SIGNATURE_COUNT } from "@/app/constants";

const problems = [
  {
    number: "01",
    emoji: "💧",
    tag: "Crisis Hídrica",
    title: "Sin agua, no hay vida.",
    description:
      "El Espino recarga los acuíferos que abastecen a miles de familias. Es nuestra única defensa contra la sed. Si lo destruyen, en 20 años San Salvador enfrentará una crisis hídrica sin precedentes. El agua no se improvisa. El bosque sí tarda un siglo en crecer.",
    color: "#3B82F6",
    accent: "#DBEAFE",
  },
  {
    number: "02",
    emoji: "😮‍💨",
    tag: "Calidad del Aire",
    title: "Estamos perdiendo el aire que respiramos.",
    description:
      "91 hectáreas de bosque producen el oxígeno vital de la capital. Sin El Espino, San Salvador se convierte en una ciudad sofocante. Los primeros en pagar el precio serán los niños y los ancianos. No podemos devolverles ese aire una vez que se vaya.",
    color: "#16A34A",
    accent: "#DCFCE7",
  },
  {
    number: "03",
    emoji: "🔥",
    tag: "Isla de Calor",
    title: "San Salvador se está cociendo vivo.",
    description:
      "Las temperaturas ya están subiendo. Sin El Espino regulando el microclima, el calor será insoportable. El concreto acumula calor — el bosque lo absorbe. Estamos eliminando nuestra única sombra natural, y la población más vulnerable pagará con su salud.",
    color: "#DC2626",
    accent: "#FEE2E2",
  },
  {
    number: "04",
    emoji: "🦜",
    tag: "Extinción Irreversible",
    title: "Especies que nunca volverán.",
    description:
      "El torogoz, los venados, los tucanes viven aquí. Una vez destruido El Espino, desaparecen para siempre. Nuestros hijos verán fotos — nunca los animales reales. Eso no es desarrollo: es un crimen contra las generaciones que vienen.",
    color: "#EA580C",
    accent: "#FFEDD5",
  },
  {
    number: "05",
    emoji: "🏗️",
    tag: "Cemento sobre bosque",
    title: "Sacrificando el futuro por un edificio.",
    description:
      "55,711 m² de bosque protegido podrían volverse cemento. Cada árbol que cae es sombra, agua y aire que la ciudad pierde. ¿Realmente vale más un edificio que el único pulmón verde de la capital?",
    color: "#7C3AED",
    accent: "#EDE9FE",
  },
  {
    number: "06",
    emoji: "⏳",
    tag: "Patrimonio Irreemplazable",
    title: "Una vez perdido, se pierde para siempre.",
    description:
      "Este bosque tiene más de 100 años. No se recupera en décadas. Cuando caigan esos árboles, estaremos robándoles su herencia a nuestros hijos. No habrá manera de deshacer el daño. El tiempo se acaba — y con él, el Ecoparque El Espino.",
    color: "#B45309",
    accent: "#FEF3C7",
  },
];

export default function ProblemCards() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(motionOK, () => {
      const q = gsap.utils.selector(ref);
      kicker(q(".pKicker"), ref.current!);
      riseChars(q(".pTitle"), q(".pTitle")[0]);
      gsap.from(q(".pIntro"), { opacity: 0, y: 20, duration: 0.8, scrollTrigger: { trigger: q(".pIntro")[0], start: "top 85%" } });

      /* cada problema: la línea se dibuja, el número gira y entra, el emoji rebota */
      q(".pRow").forEach((row) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: "top 85%" } });
        tl.from(row.querySelector(".pLine"), { scaleX: 0, transformOrigin: "left", duration: 1, ease: "expo.inOut" })
          .from(row.querySelector(".pNum"), { rotationX: -90, opacity: 0, transformOrigin: "50% 100%", duration: 0.8, ease: "back.out(2)" }, 0.2)
          .from(row.querySelector(".pEmoji"), { scale: 0, rotation: -60, duration: 0.7, ease: "elastic.out(1, 0.4)" }, 0.35)
          .from(row.querySelectorAll(".pRise"), { y: 30, opacity: 0, stagger: 0.08, duration: 0.7, ease: "expo.out" }, 0.3);
        /* se enciende cuando pasa por el centro de la pantalla */
        gsap.fromTo(row, { opacity: 0.35 }, { opacity: 1, ease: "none", scrollTrigger: { trigger: row, start: "top 80%", end: "top 50%", scrub: true } });
      });

      /* la franja verde barre de izquierda a derecha y el reloj de arena gira */
      gsap.from(q(".pStrip"), { clipPath: "inset(0 100% 0 0)", duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: q(".pStrip")[0], start: "top 85%" } });
      gsap.to(q(".pHourglass"), { rotation: 180, duration: 0.8, ease: "back.inOut(2)", repeat: -1, repeatDelay: 1.2 });
    });
  }, { scope: ref });

  return (
    <section id="problema" ref={ref} className="relative pt-20 pb-0 bg-white overflow-hidden">
      <div className="max-w-360 mx-auto px-5 sm:px-10 lg:px-16 xl:px-20">

        {/* Header */}
        <div
          className="mb-14"
        >
          <p
            className="pKicker flex items-center gap-3 text-red-600/60 text-[10px] font-bold tracking-[0.3em] uppercase mb-5"
          >
            <span className="w-6 h-px bg-red-600/50" />
            Lo que está en juego
          </p>

          <div className="pTitle mb-4">
          <div className="mb-1">
            <h2
              className="font-display text-5xl sm:text-6xl md:text-5xl text-navy leading-none tracking-tight"
            >
              Lo que perdemos sin el
            </h2>
          </div>
          <div>
            <h2
              className="font-sans font-black text-4xl sm:text-5xl md:text-6xl leading-none tracking-tight text-green-dark"
            >
              Pulmón Verde
            </h2>
          </div>
          </div>
          <p
            className="pIntro text-navy/50 text-base sm:text-lg max-w-2xl leading-relaxed"
          >
            Cada árbol talado es una pérdida que no tiene marcha atrás. Lo que está en juego no es solo un parque — es el agua, el aire, la temperatura y la vida de toda una ciudad.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16">
          {problems.map((problem) => (
            <div
              key={problem.title}
              className="pRow relative group py-7 flex gap-5 items-start"
            >
              <span className="pLine absolute left-0 right-0 top-0 h-px bg-navy/10" aria-hidden />
              {/* Number */}
              <span
                className="pNum hidden sm:block font-display text-4xl leading-none shrink-0 mt-0.5 opacity-25 group-hover:opacity-50 transition-opacity"
                style={{ color: problem.color }}
              >
                {problem.number}
              </span>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="pEmoji inline-block text-lg">{problem.emoji}</span>
                  <span
                    className="text-[10px] font-bold tracking-widest uppercase"
                    style={{ color: problem.color }}
                  >
                    {problem.tag}
                  </span>
                </div>

                <h3 className="pRise font-display text-lg sm:text-xl leading-snug text-navy mb-2">
                  {problem.title}
                </h3>

                <p className="pRise text-navy/50 text-sm leading-relaxed">
                  {problem.description}
                </p>
              </div>
            </div>
          ))}
        </div>


      </div>

      {/* Bottom CTA strip — full width */}
      <div
        className="pStrip mt-14 bg-green-primary overflow-hidden"
      >
        <div className="max-w-360 mx-auto px-5 sm:px-10 lg:px-16 xl:px-20 py-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
          <span className="pHourglass inline-block text-2xl">⏳</span>
          <div className="flex-1">
            <p className="font-display text-xl sm:text-2xl text-navy leading-snug mb-1">
              Ya somos <span className="font-black">{SIGNATURE_COUNT}</span> — vamos por 1,000,000.
            </p>
            <p className="text-navy/60 text-sm leading-relaxed">
              Cada firma acerca la meta. Actúa ahora antes de que sea demasiado tarde.
            </p>
          </div>
          <a
            href={PETITION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-orange-vibrant text-white font-black text-sm hover:bg-[#d4511f] transition-all duration-200 shadow-lg shadow-orange-200 pulse-btn"
          >
            ✍️ Firma Ahora
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
