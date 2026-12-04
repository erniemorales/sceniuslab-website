import Link from "next/link";
import { SITE, NAV_LINKS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-scenius-950">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="text-xl font-bold tracking-tight">
              <span className="text-white">scenius</span>
              <span className="text-scenius-400">lab</span>
            </Link>
            <p className="mt-4 text-sm text-gray-500 max-w-sm leading-relaxed">
              Comunidad de artes corporales y cultura del movimiento en la Ciudad de Mexico.
              Parkour, danza aerea, trampolin, breaking, yoga y mas.
            </p>
            <p className="mt-4 text-xs text-gray-600">
              {SITE.address}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Navegacion</h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-500 hover:text-gray-300 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contacto"
                  className="text-sm text-gray-500 hover:text-gray-300 transition-colors"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Contacto</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-sm text-gray-500 hover:text-gray-300 transition-colors"
                >
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${SITE.whatsapp.replace("+", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-500 hover:text-gray-300 transition-colors"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-500 hover:text-gray-300 transition-colors"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={SITE.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-500 hover:text-gray-300 transition-colors"
                >
                  TikTok
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-600">
            © 2026 {SITE.name} (asociación civil), operador de Moon Spot MX. Ciudad de México.
          </p>
          <p className="text-xs text-gray-600 text-center md:text-right">
            RFC: {SITE.rfc} · Tel. <a href={`tel:${SITE.whatsapp}`} className="hover:text-gray-300">{SITE.whatsappLegible}</a> ·{" "}
            <a href={SITE.privacyUrl} className="hover:text-gray-300 underline">Aviso de privacidad</a> ·{" "}
            <a href={SITE.termsUrl} className="hover:text-gray-300 underline">Términos</a> ·{" "}
            <a href={SITE.dataDeletionUrl} className="hover:text-gray-300 underline">Eliminar mis datos</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
