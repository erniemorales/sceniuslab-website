"use client";

import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";
import { format, parseISO } from "date-fns";
import { es } from "date-fns/locale";
import FadeIn from "@/components/animations/FadeIn";
import StaggerContainer, { StaggerItem } from "@/components/animations/StaggerContainer";
import GlowCard from "@/components/animations/GlowCard";
import type { Event } from "@/lib/constants";

function formatDate(dateStr: string): string {
  try {
    return format(parseISO(dateStr), "d 'de' MMMM, yyyy", { locale: es });
  } catch {
    return dateStr;
  }
}

export default function EventsPreview({ events }: { events: Event[] }) {
  return (
    <section className="py-24 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <p className="text-scenius-400 font-mono text-sm tracking-widest uppercase mb-4">
            Proximos Eventos
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            No te pierdas nada
          </h2>
          <p className="text-gray-400 max-w-xl mb-12">
            Jams, clases abiertas, talleres y noches de baile social.
          </p>
        </FadeIn>

        <StaggerContainer className="grid md:grid-cols-3 gap-6">
          {events.map((event) => (
            <StaggerItem key={event.slug}>
              <GlowCard glowColor={event.color + "26"} className="h-full">
                <div className="p-0 flex flex-col h-full">
                  {/* Gradient image placeholder */}
                  <div
                    className="h-48 rounded-t-2xl relative overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${event.color}33 0%, ${event.color}11 100%)`,
                    }}
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Calendar className="w-12 h-12 opacity-20" style={{ color: event.color }} />
                    </div>
                    {/* Date badge */}
                    <div className="absolute bottom-3 left-3">
                      <span
                        className="text-xs font-mono px-3 py-1.5 rounded-full"
                        style={{
                          backgroundColor: event.color + "22",
                          color: event.color,
                        }}
                      >
                        {formatDate(event.date)}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {event.title}
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed mb-4 flex-1">
                      {event.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span
                        className={`text-xs font-mono px-3 py-1 rounded-full ${event.tagBgClass} ${event.tagTextClass}`}
                      >
                        {event.category}
                      </span>
                      <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 text-gray-400">
                        {event.capacity}
                      </span>
                    </div>

                    {/* Link */}
                    <Link
                      href={`/eventos`}
                      className={`text-sm font-medium ${event.colorClass} flex items-center gap-1 hover:gap-2 transition-all`}
                    >
                      Ver detalles <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </GlowCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn delay={0.4} className="mt-10 text-center">
          <Link
            href="/eventos"
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
          >
            Ver todos los eventos <ArrowRight className="w-4 h-4" />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
