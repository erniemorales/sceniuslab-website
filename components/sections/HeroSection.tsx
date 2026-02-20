"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import FadeIn from "@/components/animations/FadeIn";

const stats = [
  { value: "7+", label: "Disciplinas" },
  { value: "CDMX", label: "Ciudad de Mexico" },
  { value: "Todas", label: "Las Edades" },
  { value: "400m\u00B2", label: "De Espacio" },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center hero-grid overflow-hidden">
      {/* Ambient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-scenius-600/20 rounded-full blur-3xl float" />
      <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-pink-600/10 rounded-full blur-3xl float-delay" />
      <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-cyan-600/10 rounded-full blur-3xl float-delay-2" />

      <div className="relative max-w-6xl mx-auto px-6 pt-32 pb-20 w-full">
        <div className="max-w-3xl">
          <FadeIn delay={0}>
            <p className="text-scenius-400 font-mono text-sm tracking-widest uppercase mb-6">
              Comunidad / CDMX
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-8">
              El{" "}
              <span className="gradient-text">movimiento</span>
              <br />
              empieza{" "}
              <span className="gradient-text">aqui.</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="text-lg md:text-xl text-gray-400 max-w-xl mb-10 leading-relaxed">
              Scenius Lab es una comunidad de artes corporales y cultura del
              movimiento en la Ciudad de Mexico. Parkour, danza aerea,
              trampolin, breaking, yoga y mas. Ven a entrenar.
            </p>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/disciplinas"
                className="px-8 py-3.5 bg-white text-scenius-900 font-semibold rounded-full hover:bg-gray-100 transition-all hover:shadow-lg hover:shadow-white/10"
              >
                Explora Disciplinas
              </Link>
              <Link
                href="/contacto"
                className="px-8 py-3.5 border border-white/20 text-white font-medium rounded-full hover:bg-white/5 transition-all"
              >
                Agenda tu Clase
              </Link>
            </div>
          </FadeIn>
        </div>

        {/* Stats */}
        <FadeIn delay={0.5}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 pt-10 border-t border-white/5">
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <p className="text-3xl font-bold text-white">{stat.value}</p>
                <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
