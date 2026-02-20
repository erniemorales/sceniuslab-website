import type { Metadata } from "next";
import { EVENTS, TESTIMONIALS } from "@/lib/constants";
import ComunidadClient from "./ComunidadClient";

export const metadata: Metadata = {
  title: "Comunidad",
  description:
    "La comunidad de Scenius Lab: eventos, galerias, historias de miembros y mas. Unete al movimiento en CDMX.",
};

export default function ComunidadPage() {
  return <ComunidadClient events={EVENTS} testimonials={TESTIMONIALS} />;
}
