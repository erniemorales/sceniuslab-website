"use client";

import { useState } from "react";
import { Calendar, MapPin, Users, Clock, ArrowRight } from "lucide-react";
import { format, parseISO } from "date-fns";
import { es } from "date-fns/locale";
import FadeIn from "@/components/animations/FadeIn";
import StaggerContainer, { StaggerItem } from "@/components/animations/StaggerContainer";
import GlowCard from "@/components/animations/GlowCard";
import PageTransition from "@/components/animations/PageTransition";
import { SITE } from "@/lib/constants";
import type { Event } from "@/lib/constants";

const CATEGORIES = ["Todos", "Jam", "Taller", "Social", "Open Mat"];

function formatDate(dateStr: string): string {
  try {
    return format(parseISO(dateStr), "EEEE d 'de' MMMM, yyyy", { locale: es });
  } catch {
    return dateStr;
  }
}

export default function EventosClient({ events }: { events: Event[] }) {
  const [filter, setFilter] = useState("Todos");

  const filtered = filter === "Todos"
    ? events
    : events.filter((e) => e.category === filter);

  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-amber-600/10 rounded-full blur-3xl float" />
        <div className="max-w-6xl mx-auto px-6">
          <FadeIn>
            <p className="text-scenius-400 font-mono text-sm tracking-widest uppercase mb-4">
              Eventos
            </p>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              No te pierdas <span className="gradient-text">nada</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl leading-relaxed">
              Jams, clases abiertas, talleres, noches de baile social y musica en vivo.
              Siempre hay algo pasando en Moon Spot.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Filters */}
      <section className="pb-8">
        <div className="max-w-6xl mx-auto px-6">
          <FadeIn>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`text-sm font-mono px-4 py-2 rounded-full transition-all ${
                    filter === cat
                      ? "bg-scenius-600 text-white"
                      : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Events List */}
      <section className="pb-16">
        <div className="max-w-6xl mx-auto px-6">
          <StaggerContainer className="grid md:grid-cols-2 gap-6">
            {filtered.map((event) => (
              <StaggerItem key={event.slug}>
                <GlowCard glowColor={event.color + "26"} className="overflow-hidden h-full">
                  {/* Image placeholder */}
                  <div
                    className="h-48 relative"
                    style={{
                      background: `linear-gradient(135deg, ${event.color}33 0%, ${event.color}11 100%)`,
                    }}
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Calendar className="w-16 h-16 opacity-10" style={{ color: event.color }} />
                    </div>
                    <div className="absolute top-4 left-4">
                      <span
                        className="text-xs font-mono font-bold px-3 py-1.5 rounded-full"
                        style={{ backgroundColor: event.color, color: "#070512" }}
                      >
                        {event.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2">{event.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed mb-4">
                      {event.description}
                    </p>

                    <div className="space-y-2 mb-6">
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(event.date)}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Clock className="w-4 h-4" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <MapPin className="w-4 h-4" />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Users className="w-4 h-4" />
                        <span>{event.capacity}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-white">{event.price}</span>
                      <a
                        href={`https://wa.me/${SITE.whatsapp.replace("+", "")}?text=Hola! Me interesa el evento: ${event.title}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2 rounded-full font-medium text-sm transition-all"
                        style={{ backgroundColor: event.color, color: "#070512" }}
                      >
                        Reservar
                      </a>
                    </div>
                  </div>
                </GlowCard>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-500">No hay eventos en esta categoria por ahora.</p>
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
