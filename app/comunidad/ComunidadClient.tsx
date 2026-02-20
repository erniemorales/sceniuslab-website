"use client";

import Link from "next/link";
import { Calendar, ArrowRight, Quote, Users, Camera, Award } from "lucide-react";
import { format, parseISO } from "date-fns";
import { es } from "date-fns/locale";
import FadeIn from "@/components/animations/FadeIn";
import StaggerContainer, { StaggerItem } from "@/components/animations/StaggerContainer";
import GlowCard from "@/components/animations/GlowCard";
import PageTransition from "@/components/animations/PageTransition";
import type { Event, Testimonial } from "@/lib/constants";

function formatDate(dateStr: string): string {
  try {
    return format(parseISO(dateStr), "d 'de' MMMM", { locale: es });
  } catch {
    return dateStr;
  }
}

export default function ComunidadClient({
  events,
  testimonials,
}: {
  events: Event[];
  testimonials: Testimonial[];
}) {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-pink-600/10 rounded-full blur-3xl float" />
        <div className="max-w-6xl mx-auto px-6">
          <FadeIn>
            <p className="text-scenius-400 font-mono text-sm tracking-widest uppercase mb-4">
              Comunidad
            </p>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              La familia <span className="gradient-text">Moon Spot</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl leading-relaxed">
              Movimiento, amistad y cultura. Esto es lo que pasa cuando la gente
              se junta a crear. Conoce nuestra comunidad de atletas, artistas y sonadores.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Stats */}
      <section className="pb-16">
        <div className="max-w-6xl mx-auto px-6">
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Users, label: "Miembros activos", value: "150+" },
              { icon: Calendar, label: "Eventos al mes", value: "12+" },
              { icon: Camera, label: "Fotos de comunidad", value: "500+" },
              { icon: Award, label: "Disciplinas", value: "7" },
            ].map((stat) => (
              <StaggerItem key={stat.label}>
                <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-6 text-center">
                  <stat.icon className="w-6 h-6 text-scenius-400 mx-auto mb-3" />
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Events Feed */}
      <section className="py-16 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-3xl font-bold mb-8">Proximos eventos</h2>
          </FadeIn>

          <StaggerContainer className="space-y-4">
            {events.map((event) => (
              <StaggerItem key={event.slug}>
                <GlowCard glowColor={event.color + "26"} className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center gap-4">
                    {/* Date */}
                    <div
                      className="flex-shrink-0 w-16 h-16 rounded-xl flex flex-col items-center justify-center"
                      style={{ backgroundColor: event.color + "22" }}
                    >
                      <span className="text-xs font-mono" style={{ color: event.color }}>
                        {formatDate(event.date).split(" ")[0]}
                      </span>
                      <span className="text-xs text-gray-500">
                        {formatDate(event.date).split(" ").slice(1, 3).join(" ")}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white">{event.title}</h3>
                      <p className="text-sm text-gray-400 mt-1">{event.description}</p>
                      <div className="flex flex-wrap gap-2 mt-3">
                        <span className={`text-xs font-mono px-2 py-0.5 rounded-full ${event.tagBgClass} ${event.tagTextClass}`}>
                          {event.category}
                        </span>
                        <span className="text-xs text-gray-500">{event.time}</span>
                        <span className="text-xs text-gray-500">{event.location}</span>
                      </div>
                    </div>

                    {/* Price + CTA */}
                    <div className="flex-shrink-0 text-right">
                      <p className="text-sm font-medium text-white">{event.price}</p>
                      <Link href="/eventos" className={`text-xs ${event.colorClass} mt-1 inline-flex items-center gap-1`}>
                        Ver mas <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </GlowCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-16 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-3xl font-bold mb-8">Galeria de la comunidad</h2>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="gallery-masonry">
              {Array.from({ length: 12 }).map((_, i) => {
                const colors = [
                  "#8b5cf6", "#f472b6", "#22d3ee", "#fbbf24",
                  "#34d399", "#818cf8", "#fb7185", "#8b5cf6",
                  "#f472b6", "#22d3ee", "#34d399", "#fbbf24",
                ];
                const heights = ["aspect-square", "aspect-[3/4]", "aspect-video", "aspect-square",
                  "aspect-[3/4]", "aspect-square", "aspect-video", "aspect-[3/4]",
                  "aspect-square", "aspect-video", "aspect-[3/4]", "aspect-square"];
                const captions = [
                  "Jam de parkour en Zona Centrifuga",
                  "Clase de danza aerea con telas",
                  "Trampolin freestyle session",
                  "Breaking cypher abierto",
                  "Pilates reformer clase matutina",
                  "Yoga al amanecer en el foro",
                  "Noche de salsa social",
                  "Entrenamiento de fuerza grupal",
                  "Workshop de danza aerea invitado",
                  "Kids parkour clase sabatina",
                  "Comunidad despues del jam",
                  "Vista aerea del espacio Moon Spot",
                ];
                return (
                  <div
                    key={i}
                    className={`${heights[i]} rounded-xl overflow-hidden relative group cursor-pointer`}
                    style={{
                      background: `linear-gradient(${135 + i * 25}deg, ${colors[i]}22 0%, ${colors[i]}08 100%)`,
                    }}
                  >
                    <div className="absolute inset-0 bg-scenius-950/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                      <span className="text-xs text-white/80 font-mono">{captions[i]}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-3xl font-bold mb-8">Voces de la comunidad</h2>
          </FadeIn>

          <StaggerContainer className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <StaggerItem key={i}>
                <GlowCard className="p-8 h-full flex flex-col">
                  <Quote className="w-8 h-8 text-scenius-500/30 mb-4" />
                  <p className="text-gray-300 italic leading-relaxed flex-1">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-6 pt-4 border-t border-white/5">
                    <p className="text-sm font-medium text-white">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.discipline} / {t.since}</p>
                  </div>
                </GlowCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </PageTransition>
  );
}
