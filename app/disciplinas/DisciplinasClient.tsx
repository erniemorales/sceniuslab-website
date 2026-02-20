"use client";

import Link from "next/link";
import { ExternalLink, Clock, DollarSign } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import StaggerContainer, { StaggerItem } from "@/components/animations/StaggerContainer";
import GlowCard from "@/components/animations/GlowCard";
import PageTransition from "@/components/animations/PageTransition";
import type { Discipline } from "@/lib/constants";

export default function DisciplinasClient({
  disciplines,
  moonspotUrl,
}: {
  disciplines: Discipline[];
  moonspotUrl: string;
}) {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-scenius-600/15 rounded-full blur-3xl float" />
        <div className="absolute bottom-1/4 right-1/3 w-64 h-64 bg-cyan-600/10 rounded-full blur-3xl float-delay" />

        <div className="max-w-6xl mx-auto px-6">
          <FadeIn>
            <p className="text-scenius-400 font-mono text-sm tracking-widest uppercase mb-4">
              Disciplinas
            </p>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Encuentra tu <span className="gradient-text">movimiento</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl leading-relaxed">
              Desde parkour hasta yoga. Cada disciplina es una forma diferente de
              expresion. Todas se imparten en Moon Spot, nuestro espacio de 400m&#178;
              en Benito Juarez, CDMX.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Disciplines Grid */}
      <section className="pb-16">
        <div className="max-w-6xl mx-auto px-6">
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {disciplines.map((d) => (
              <StaggerItem key={d.slug}>
                <GlowCard glowColor={d.color + "26"} className="p-8 h-full flex flex-col">
                  {/* Color header band */}
                  <div
                    className="h-2 w-16 rounded-full mb-6"
                    style={{ backgroundColor: d.color }}
                  />

                  {/* Name */}
                  <h2 className="text-2xl font-bold text-white mb-3">{d.name}</h2>

                  {/* Description */}
                  <p className="text-sm text-gray-400 leading-relaxed mb-6 flex-1">
                    {d.description}
                  </p>

                  {/* Details */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3 text-sm">
                      <DollarSign className="w-4 h-4 text-gray-600" />
                      <span className="text-gray-400">{d.priceRange}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Clock className="w-4 h-4 text-gray-600" />
                      <span className="text-gray-400">{d.schedule}</span>
                    </div>
                  </div>

                  {/* Tag */}
                  <div className="mb-4">
                    <span className={`text-xs font-mono px-3 py-1 rounded-full ${d.tagBgClass} ${d.tagTextClass}`}>
                      {d.name}
                    </span>
                  </div>

                  {/* CTA */}
                  <a
                    href={`${moonspotUrl}/disciplinas/${d.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium transition-colors"
                    style={{ color: d.color }}
                  >
                    Ver horarios en Moon Spot <ExternalLink className="w-4 h-4" />
                  </a>
                </GlowCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Trial CTA */}
      <section className="py-16 bg-white/[0.02] border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              No sabes cual elegir?
            </h2>
            <p className="text-lg text-gray-400 mb-8 max-w-lg mx-auto">
              Ven a una clase de prueba gratis. Experimenta el espacio, conoce a
              los instructores y encuentra tu disciplina.
            </p>
            <Link
              href="/contacto"
              className="inline-block px-10 py-4 bg-white text-scenius-900 font-bold rounded-full hover:bg-gray-100 transition-all hover:shadow-lg hover:shadow-white/10 text-lg"
            >
              Agenda tu Clase
            </Link>
          </FadeIn>
        </div>
      </section>
    </PageTransition>
  );
}
