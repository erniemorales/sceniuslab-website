"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import type { Testimonial } from "@/lib/constants";

export default function CommunityHighlight({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <p className="text-scenius-400 font-mono text-sm tracking-widest uppercase mb-4">
            Comunidad
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            La familia Moon Spot
          </h2>
          <p className="text-gray-400 max-w-xl mb-16">
            Movimiento, amistad y cultura. Esto es lo que pasa cuando la gente se junta a crear.
          </p>
        </FadeIn>

        {/* Gallery placeholder grid */}
        <FadeIn delay={0.2}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-16">
            {Array.from({ length: 8 }).map((_, i) => {
              const colors = [
                "#8b5cf6", "#f472b6", "#22d3ee", "#fbbf24",
                "#34d399", "#818cf8", "#fb7185", "#8b5cf6",
              ];
              return (
                <div
                  key={i}
                  className="aspect-square rounded-xl overflow-hidden relative group cursor-pointer"
                  style={{
                    background: `linear-gradient(${135 + i * 20}deg, ${colors[i]}22 0%, ${colors[i]}08 100%)`,
                  }}
                >
                  <div className="absolute inset-0 bg-scenius-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                    <span className="text-xs text-white/80 font-mono">
                      {["Jam de parkour", "Clase de telas", "Trampolin session", "Open cypher",
                        "Yoga al amanecer", "Pilates reformer", "Noche de salsa", "Comunidad"][i]}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </FadeIn>

        {/* Testimonial carousel */}
        <FadeIn delay={0.3}>
          <div className="max-w-2xl mx-auto text-center">
            <Quote className="w-10 h-10 text-scenius-500/40 mx-auto mb-6" />

            <div className="relative min-h-[160px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="w-full"
                >
                  <p className="text-xl md:text-2xl text-white italic leading-relaxed mb-6">
                    &ldquo;{testimonials[current].quote}&rdquo;
                  </p>
                  <p className="text-sm text-gray-400">
                    <span className="text-white font-medium">{testimonials[current].name}</span>
                    {" / "}
                    {testimonials[current].discipline}
                  </p>
                  <p className="text-xs text-gray-600 mt-1">
                    {testimonials[current].since}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/30 transition-colors"
                aria-label="Anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      i === current ? "bg-scenius-400 w-6" : "bg-white/20"
                    }`}
                    aria-label={`Testimonio ${i + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/30 transition-colors"
                aria-label="Siguiente"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
