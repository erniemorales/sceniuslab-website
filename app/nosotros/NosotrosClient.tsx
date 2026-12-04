"use client";

import { Zap, Rocket, Shield, Coffee, Heart, Target, Users, Lightbulb, Handshake, Leaf } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import StaggerContainer, { StaggerItem } from "@/components/animations/StaggerContainer";
import GlowCard from "@/components/animations/GlowCard";
import PageTransition from "@/components/animations/PageTransition";
import { ZONES } from "@/lib/constants";

const zoneIcons: Record<string, React.ReactNode> = {
  Zap: <Zap className="w-5 h-5" />,
  Rocket: <Rocket className="w-5 h-5" />,
  Shield: <Shield className="w-5 h-5" />,
  Coffee: <Coffee className="w-5 h-5" />,
  Heart: <Heart className="w-5 h-5" />,
};

const values = [
  { name: "Comunidad", description: "Todo lo que hacemos es para y por la comunidad", icon: Users },
  { name: "Creatividad", description: "El movimiento como forma de expresion artistica", icon: Lightbulb },
  { name: "Excelencia", description: "Estamos comprometidos con la calidad en cada clase", icon: Target },
  { name: "Colaboracion", description: "Crecemos juntos, no en competencia", icon: Handshake },
  { name: "Sostenibilidad", description: "Construimos para el largo plazo", icon: Leaf },
];

const timeline = [
  { year: "2024", event: "Nace la idea de Scenius Lab como comunidad de movimiento en CDMX" },
  { year: "2024", event: "Se establece Moon Spot como espacio fisico de 400m2 en Benito Juarez" },
  { year: "2025", event: "Scenius Lab A.C. se constituye como asociacion civil (RFC: SLA250224E78)" },
  { year: "2025", event: "Primeras clases regulares: parkour, danza aerea, trampolin" },
  { year: "2025", event: "Primer jam abierto con mas de 80 asistentes" },
  { year: "2026", event: "Expansion a 7 disciplinas y lanzamiento de programa de certificaciones" },
  { year: "2030", event: "Vision: El hub de movimiento y creatividad mas innovador de Latinoamerica" },
];

export default function NosotrosClient() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute top-1/4 left-1/3 w-80 h-80 bg-scenius-600/15 rounded-full blur-3xl float" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl float-delay" />

        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <FadeIn>
              <p className="text-scenius-400 font-mono text-sm tracking-widest uppercase mb-4">
                Nosotros
              </p>
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Inteligencia colectiva a traves del{" "}
                <span className="gradient-text">movimiento</span>
              </h1>
              <p className="text-gray-400 leading-relaxed mb-6">
                <strong className="text-white">Scenius</strong> es la inteligencia colectiva que
                surge cuando personas creativas se reunen y se empujan mutuamente hacia un
                trabajo extraordinario. Eso es lo que cultivamos.
              </p>
              <p className="text-gray-400 leading-relaxed mb-6">
                Somos una asociacion civil que construye comunidad a traves del deporte, las
                artes corporales y la cultura del movimiento en la Ciudad de Mexico. Nuestro
                espacio, Moon Spot, es un laboratorio de 400m&#178; donde atletas, artistas y
                curiosos se encuentran para entrenar, crear y crecer juntos.
              </p>
              <p className="text-gray-400 leading-relaxed">
                No somos un gimnasio. Somos una comunidad con un techo, buena musica y la
                conviccion de que el movimiento transforma vidas.
              </p>
            </FadeIn>

            <FadeIn delay={0.2}>
              <GlowCard className="p-8">
                {/* Mission */}
                <div className="mb-6">
                  <h3 className="text-sm font-mono text-scenius-400 uppercase tracking-wider mb-2">
                    Nuestra Mision
                  </h3>
                  <p className="text-white font-medium leading-relaxed">
                    Construir la comunidad de movimiento y creatividad mas vibrante de Mexico,
                    donde cada persona encuentra su forma de expresion a traves del cuerpo.
                  </p>
                </div>

                <div className="border-t border-white/5 pt-6 mb-6">
                  <h3 className="text-sm font-mono text-scenius-400 uppercase tracking-wider mb-2">
                    Vision 2030
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Ser el hub de movimiento y creatividad mas innovador de Latinoamerica,
                    con programas de certificacion reconocidos y una red de comunidades
                    satelite en todo Mexico.
                  </p>
                </div>

                <div className="border-t border-white/5 pt-6">
                  <h3 className="text-sm font-mono text-scenius-400 uppercase tracking-wider mb-3">
                    Valores
                  </h3>
                  <ul className="space-y-2">
                    {values.map((v) => (
                      <li key={v.name} className="flex items-center gap-3">
                        <span className="w-1.5 h-1.5 bg-scenius-400 rounded-full flex-shrink-0" />
                        <span className="text-sm text-gray-300">{v.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </GlowCard>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* The Space */}
      <section className="py-16 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-3xl font-bold mb-2">El Espacio</h2>
            <p className="text-gray-400 mb-8">Moon Spot: 400m&#178; dedicados al movimiento en Benito Juarez, CDMX</p>
          </FadeIn>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ZONES.map((zone) => (
              <StaggerItem key={zone.name}>
                <div className="bg-white/[0.03] border border-white/5 rounded-xl p-6 hover:border-scenius-500/20 transition-colors">
                  <div className="text-scenius-400 mb-3">{zoneIcons[zone.icon]}</div>
                  <h3 className="text-white font-semibold mb-1">{zone.name}</h3>
                  <p className="text-sm text-gray-500">{zone.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Team */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-3xl font-bold mb-8">El Equipo</h2>
          </FadeIn>

          <StaggerContainer className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            <StaggerItem>
              <GlowCard className="p-6 text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-scenius-400 to-pink-500 mx-auto mb-4 flex items-center justify-center text-2xl font-bold text-white">
                  EM
                </div>
                <h3 className="text-white font-semibold">Ernesto Morales</h3>
                <p className="text-scenius-400 text-sm font-mono mt-1">Capitan de la Nave</p>
                <p className="text-gray-500 text-xs mt-2">
                  Fundador. DevOps, estrategia, fotografia y demasiadas ideas a la vez.
                </p>
              </GlowCard>
            </StaggerItem>
            <StaggerItem>
              <GlowCard className="p-6 text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-pink-400 to-amber-500 mx-auto mb-4 flex items-center justify-center text-2xl font-bold text-white">
                  ?
                </div>
                <h3 className="text-white font-semibold">Tu Nombre Aqui</h3>
                <p className="text-pink-400 text-sm font-mono mt-1">Proximo Integrante</p>
                <p className="text-gray-500 text-xs mt-2">
                  Buscamos instructores, artistas y personas con energia. Escribenos.
                </p>
              </GlowCard>
            </StaggerItem>
            <StaggerItem>
              <GlowCard className="p-6 text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-400 to-emerald-500 mx-auto mb-4 flex items-center justify-center">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.58-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                  </svg>
                </div>
                <h3 className="text-white font-semibold">Spotnick</h3>
                <p className="text-cyan-400 text-sm font-mono mt-1">Mascota Oficial</p>
                <p className="text-gray-500 text-xs mt-2">
                  Android conejo, entusiasta del parkour. Entrena nuevos soldados espaciales.
                </p>
              </GlowCard>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-white/[0.02] border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-3xl font-bold mb-8">Nuestra Historia</h2>
          </FadeIn>

          <div className="max-w-2xl">
            {timeline.map((item, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <div className="flex gap-6 mb-8 last:mb-0">
                  <div className="flex flex-col items-center">
                    <div className={`w-3 h-3 rounded-full flex-shrink-0 ${
                      i === timeline.length - 1 ? "bg-scenius-400 pulse-glow" : "bg-scenius-600"
                    }`} />
                    {i < timeline.length - 1 && (
                      <div className="w-px flex-1 bg-white/5 mt-2" />
                    )}
                  </div>
                  <div className="pb-8">
                    <span className="text-xs font-mono text-scenius-400">{item.year}</span>
                    <p className="text-gray-300 text-sm mt-1">{item.event}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
