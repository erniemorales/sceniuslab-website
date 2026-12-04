"use client";

import { useState } from "react";
import { Mail, MapPin, Clock, Send, MessageCircle, Instagram } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import GlowCard from "@/components/animations/GlowCard";
import PageTransition from "@/components/animations/PageTransition";
import { SITE, DISCIPLINES } from "@/lib/constants";

export default function ContactoClient() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Phase 1: redirect to WhatsApp with pre-filled message
    const text = `Hola! Soy ${formData.name}. Me interesa: ${formData.interest || "informacion general"}. ${formData.message}`;
    window.open(
      `https://wa.me/${SITE.whatsapp.replace("+", "")}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-scenius-600/15 rounded-full blur-3xl float" />
        <div className="max-w-6xl mx-auto px-6 text-center">
          <FadeIn>
            <p className="text-scenius-400 font-mono text-sm tracking-widest uppercase mb-4">
              Contacto
            </p>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              El siguiente paso es <span className="gradient-text">tuyo</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-xl mx-auto leading-relaxed">
              Visitanos, escribenos o simplemente aparecete. La puerta siempre esta abierta.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Form + Info */}
      <section className="pb-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Form */}
            <FadeIn>
              <GlowCard className="p-8">
                <h2 className="text-xl font-semibold text-white mb-6">Escribenos</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <input
                      type="text"
                      placeholder="Nombre"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-scenius-500/50 transition-colors"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-scenius-500/50 transition-colors"
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      placeholder="Telefono / WhatsApp"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-scenius-500/50 transition-colors"
                    />
                  </div>
                  <div>
                    <select
                      value={formData.interest}
                      onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-scenius-500/50 transition-colors appearance-none"
                    >
                      <option value="" className="bg-scenius-900">Que te interesa?</option>
                      {DISCIPLINES.map((d) => (
                        <option key={d.slug} value={d.name} className="bg-scenius-900">
                          {d.name}
                        </option>
                      ))}
                      <option value="Eventos" className="bg-scenius-900">Eventos</option>
                      <option value="Renta de espacio" className="bg-scenius-900">Renta de espacio</option>
                      <option value="Otro" className="bg-scenius-900">Otro</option>
                    </select>
                  </div>
                  <div>
                    <textarea
                      placeholder="Mensaje (opcional)"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-scenius-500/50 transition-colors resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full px-6 py-3 bg-scenius-600 hover:bg-scenius-500 text-white font-medium rounded-full transition-all hover:shadow-lg hover:shadow-scenius-600/25 flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Enviar por WhatsApp
                  </button>
                </form>

                <div className="mt-6 pt-6 border-t border-white/5 text-center">
                  <p className="text-xs text-gray-500 mb-2">O escribenos directo</p>
                  <a
                    href={`https://wa.me/${SITE.whatsapp.replace("+", "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-emerald-400 hover:text-emerald-300 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    {SITE.whatsappLegible}
                  </a>
                </div>
              </GlowCard>
            </FadeIn>

            {/* Info Card */}
            <FadeIn delay={0.2}>
              <div className="space-y-6">
                {/* Map placeholder */}
                <GlowCard className="overflow-hidden">
                  <div className="h-64 bg-gradient-to-br from-scenius-900 to-scenius-950 relative flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-8 h-8 text-scenius-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-400">Google Maps</p>
                      <p className="text-xs text-gray-600 mt-1">General Manuel Rincon 103</p>
                      <p className="text-xs text-gray-600">Col. Gral. Pedro Maria Anaya</p>
                      <p className="text-xs text-gray-600">Benito Juarez, CDMX 03340</p>
                    </div>
                  </div>
                </GlowCard>

                {/* Contact details */}
                <GlowCard className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <MapPin className="w-5 h-5 text-scenius-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm text-white font-medium">Direccion</p>
                        <p className="text-sm text-gray-400">{SITE.address}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <Clock className="w-5 h-5 text-scenius-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm text-white font-medium">Horario</p>
                        <p className="text-sm text-gray-400">Lunes a Viernes: 7:00 - 21:00</p>
                        <p className="text-sm text-gray-400">Sabado: 9:00 - 18:00</p>
                        <p className="text-sm text-gray-400">Domingo: Eventos especiales</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <Mail className="w-5 h-5 text-scenius-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm text-white font-medium">Email</p>
                        <a href={`mailto:${SITE.email}`} className="text-sm text-scenius-400 hover:text-scenius-300 transition-colors">
                          {SITE.email}
                        </a>
                      </div>
                    </div>
                  </div>
                </GlowCard>

                {/* Social */}
                <div className="flex gap-3">
                  <a
                    href={SITE.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-white/[0.03] border border-white/5 rounded-xl p-4 flex items-center justify-center gap-2 text-sm text-gray-400 hover:text-white hover:border-white/20 transition-all"
                  >
                    <Instagram className="w-5 h-5" />
                    Instagram
                  </a>
                  <a
                    href={SITE.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-white/[0.03] border border-white/5 rounded-xl p-4 flex items-center justify-center gap-2 text-sm text-gray-400 hover:text-white hover:border-white/20 transition-all"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.46V13a8.16 8.16 0 005.58 2.2V11.8a4.85 4.85 0 01-3.77-1.42V6.69h3.77z" />
                    </svg>
                    TikTok
                  </a>
                  <a
                    href={`https://wa.me/${SITE.whatsapp.replace("+", "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-white/[0.03] border border-white/5 rounded-xl p-4 flex items-center justify-center gap-2 text-sm text-gray-400 hover:text-white hover:border-white/20 transition-all"
                  >
                    <MessageCircle className="w-5 h-5" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
